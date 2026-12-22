import { NextResponse } from "next/server";
import { z } from "zod";
import { hasAdminSession } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const typeSchema = z.enum(["VIDEO", "BLOG", "NEWS", "EVENT"]);
const contentSchema = z.object({
  id: z.string().optional(),
  type: typeSchema,
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().min(2).max(5000),
  body: z.string().max(50000).optional().nullable(),
  category: z.string().trim().max(80).optional().nullable(),
  mediaUrl: z.string().trim().max(2048).optional().nullable(),
  thumbnailUrl: z.string().trim().max(2048).optional().nullable(),
  location: z.string().trim().max(240).optional().nullable(),
  startsAt: z.string().datetime().optional().nullable(),
  published: z.boolean().default(false),
});

function safeMediaUrl(value?: string | null) {
  if (!value) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? value : null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  try {
    const isAdmin = await hasAdminSession();
    const { searchParams } = new URL(request.url);
    const requestedType = searchParams.get("type");
    const type = requestedType && typeSchema.safeParse(requestedType).success
      ? (requestedType as "VIDEO" | "BLOG" | "NEWS" | "EVENT")
      : undefined;
    const items = await db.content.findMany({
      where: {
        ...(type ? { type } : {}),
        ...(isAdmin ? {} : { published: true, deletedAt: null }),
      },
      include: { _count: { select: { likes: true, comments: true } } },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    });
    const comments = await db.comment.findMany({
      where: {
        contentId: { in: items.map((item) => item.id) },
        status: isAdmin ? undefined : "APPROVED",
      },
      select: { id: true, contentId: true, name: true, message: true, status: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ items, comments });
  } catch (error) {
    console.error("[API content GET]", error);
    return NextResponse.json({ error: "Impossible de charger les contenus." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Accès administrateur requis." }, { status: 401 });
  }
  const parsed = contentSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Vérifiez les champs du contenu." }, { status: 400 });
  }
  const data = parsed.data;
  const { id: _id, ...fields } = data;
  if (data.mediaUrl && !safeMediaUrl(data.mediaUrl)) {
    return NextResponse.json({ error: "URL de média invalide." }, { status: 400 });
  }
  if (data.thumbnailUrl && !safeMediaUrl(data.thumbnailUrl)) {
    return NextResponse.json({ error: "URL de miniature invalide." }, { status: 400 });
  }
  try {
    const slug = `${data.title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100)}-${crypto.randomUUID().slice(0, 8)}`;
    const item = await db.content.create({
      data: {
        ...fields,
        slug,
        body: data.body || null,
        mediaUrl: safeMediaUrl(data.mediaUrl),
        thumbnailUrl: safeMediaUrl(data.thumbnailUrl),
        category: data.category || null,
        location: data.location || null,
        startsAt: data.startsAt ? new Date(data.startsAt) : null,
        publishedAt: data.published ? new Date() : null,
      },
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("[API content POST]", error);
    return NextResponse.json({ error: "Impossible d'enregistrer ce contenu." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Accès administrateur requis." }, { status: 401 });
  }
  const parsed = contentSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !parsed.data.id) {
    return NextResponse.json({ error: "Contenu ou champs invalides." }, { status: 400 });
  }
  const data = parsed.data;
  const { id, ...fields } = data;
  if ((data.mediaUrl && !safeMediaUrl(data.mediaUrl)) ||
      (data.thumbnailUrl && !safeMediaUrl(data.thumbnailUrl))) {
    return NextResponse.json({ error: "URL de média invalide." }, { status: 400 });
  }
  try {
    const existing = await db.content.findUnique({ where: { id }, select: { publishedAt: true } });
    if (!existing) return NextResponse.json({ error: "Contenu introuvable." }, { status: 404 });
    const item = await db.content.update({
      where: { id },
      data: {
        ...fields,
        body: data.body || null,
        mediaUrl: safeMediaUrl(data.mediaUrl),
        thumbnailUrl: safeMediaUrl(data.thumbnailUrl),
        category: data.category || null,
        location: data.location || null,
        startsAt: data.startsAt ? new Date(data.startsAt) : null,
        publishedAt: data.published ? existing.publishedAt ?? new Date() : null,
      },
    });
    return NextResponse.json({ item });
  } catch (error) {
    console.error("[API content PATCH]", error);
    return NextResponse.json({ error: "Impossible de modifier ce contenu." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Accès administrateur requis." }, { status: 401 });
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Identifiant manquant." }, { status: 400 });
  try {
    await db.content.update({
      where: { id },
      data: { published: false, deletedAt: new Date() },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[API content DELETE]", error);
    return NextResponse.json({ error: "Contenu introuvable ou suppression impossible." }, { status: 404 });
  }
}
