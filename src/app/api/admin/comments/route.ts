import { NextResponse } from "next/server";
import { z } from "zod";
import { hasAdminSession } from "@/lib/admin-auth";
import { db } from "@/lib/db";

const schema = z.object({
  id: z.string().min(1),
  status: z.enum(["PENDING", "APPROVED", "HIDDEN"]),
});

export async function GET() {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Accès administrateur requis." }, { status: 401 });
  }
  try {
    const comments = await db.comment.findMany({
      include: { content: { select: { id: true, title: true, type: true } } },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    return NextResponse.json({ comments });
  } catch (error) {
    console.error("[API admin/comments GET]", error);
    return NextResponse.json({ error: "Impossible de charger les commentaires." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Accès administrateur requis." }, { status: 401 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Action invalide." }, { status: 400 });
  try {
    const comment = await db.comment.update({
      where: { id: parsed.data.id },
      data: { status: parsed.data.status },
    });
    return NextResponse.json({ comment });
  } catch (error) {
    console.error("[API admin/comments PATCH]", error);
    return NextResponse.json({ error: "Commentaire introuvable." }, { status: 404 });
  }
}

export async function DELETE(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Accès administrateur requis." }, { status: 401 });
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Identifiant manquant." }, { status: 400 });
  try {
    await db.comment.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[API admin/comments DELETE]", error);
    return NextResponse.json({ error: "Commentaire introuvable." }, { status: 404 });
  }
}
