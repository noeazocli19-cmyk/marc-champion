import { NextResponse } from "next/server";
import { randomUUID, createHash } from "node:crypto";
import { z } from "zod";
import { db } from "@/lib/db";

const schema = z.object({
  type: z.enum(["VISIT_SESSION", "PAGE_VIEW", "CONTENT_VIEW", "VIDEO_START", "VIDEO_SIGNIFICANT", "SHARE"]),
  contentId: z.string().min(1).max(64).optional(),
  eventId: z.string().uuid().optional(),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Événement invalide." }, { status: 400 });
  const existingVisitor = request.headers.get("cookie")?.match(
    /(?:^|;\s*)portfolio_visitor=([a-f0-9-]{36})(?:;|$)/
  )?.[1];
  const visitorId = existingVisitor ?? randomUUID();
  const { type, contentId } = parsed.data;
  try {
    if (type !== "PAGE_VIEW" && type !== "VISIT_SESSION") {
      const content = await db.content.findFirst({
        where: { id: contentId, published: true, deletedAt: null },
        select: { id: true, type: true },
      });
      if (!content) return NextResponse.json({ error: "Contenu introuvable." }, { status: 404 });
      if (type.startsWith("VIDEO_") && content.type !== "VIDEO") {
        return NextResponse.json({ error: "Événement vidéo invalide." }, { status: 400 });
      }
    }

    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    const dedupe = type === "VIDEO_START" || type === "VIDEO_SIGNIFICANT"
      ? `${type}:${contentId}:${visitorId}:${day}`
      : `${type}:${contentId ?? "site"}:${visitorId}:${parsed.data.eventId ?? randomUUID()}`;
    const eventKey = createHash("sha256").update(dedupe).digest("hex");
    await db.analyticsEvent.upsert({
      where: { eventKey },
      create: { type, contentId: contentId ?? null, visitorId, eventKey },
      update: {},
    });
    const response = NextResponse.json({ success: true });
    response.cookies.set("portfolio_visitor", visitorId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  } catch (error) {
    console.error("[API analytics]", error);
    return NextResponse.json({ error: "Événement non enregistré." }, { status: 500 });
  }
}
