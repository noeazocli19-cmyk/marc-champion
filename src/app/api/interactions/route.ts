import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { db } from "@/lib/db";

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("like"), contentId: z.string().min(1).max(64) }),
  z.object({
    action: z.literal("comment"),
    contentId: z.string().min(1).max(64),
    name: z.string().trim().min(2).max(80),
    message: z.string().trim().min(2).max(1500),
  }),
]);

function responseWithVisitor(data: unknown, status: number, visitorId: string) {
  const response = NextResponse.json(data, { status });
  response.cookies.set("portfolio_visitor", visitorId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return response;
}

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const cookie = request.headers.get("cookie")?.match(/(?:^|;\s*)portfolio_visitor=([a-f0-9-]{36})(?:;|$)/)?.[1];
  const visitorId = cookie ?? randomUUID();
  try {
    const content = await db.content.findFirst({
      where: { id: parsed.data.contentId, published: true, deletedAt: null },
      select: { id: true },
    });
    if (!content)     return responseWithVisitor({ error: "Contenu introuvable." }, 404, visitorId);

    if (parsed.data.action === "like") {
      await db.contentLike.upsert({
        where: { contentId_visitorId: { contentId: content.id, visitorId } },
        create: { contentId: content.id, visitorId },
        update: {},
      });
      const likes = await db.contentLike.count({ where: { contentId: content.id } });
      return responseWithVisitor({ success: true, likes }, 200, visitorId);
    }

    const recentComment = await db.comment.findFirst({
      where: { contentId: content.id, visitorId, createdAt: { gte: new Date(Date.now() - 30_000) } },
      select: { id: true },
    });
    if (recentComment) {
      return responseWithVisitor(
        { error: "Veuillez patienter avant d'envoyer un autre commentaire." },
        429,
        visitorId
      );
    }
    const comment = await db.comment.create({
      data: { contentId: content.id, visitorId, name: parsed.data.name, message: parsed.data.message },
      select: { id: true, name: true, message: true, createdAt: true, status: true },
    });
    return responseWithVisitor(
      { success: true, message: "Commentaire envoyé pour modération.", comment },
      201,
      visitorId
    );
  } catch (error) {
    console.error("[API interactions]", error);
    return NextResponse.json({ error: "Impossible d'enregistrer l'interaction." }, { status: 500 });
  }
}
