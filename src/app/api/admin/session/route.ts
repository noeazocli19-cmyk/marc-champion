import { NextResponse } from "next/server";
import { z } from "zod";
import {
  adminCookie,
  createAdminToken,
  verifyAdminPassword,
} from "@/lib/admin-auth";

const credentialsSchema = z.object({
  password: z.string().min(1).max(200),
});

export async function POST(request: Request) {
  try {
    const body = credentialsSchema.safeParse(await request.json());
    if (!body.success) {
      return NextResponse.json({ error: "Mot de passe invalide." }, { status: 400 });
    }
    if (!verifyAdminPassword(body.data.password)) {
      return NextResponse.json({ error: "Identifiants incorrects." }, { status: 401 });
    }
    const response = NextResponse.json({ success: true });
    response.cookies.set(adminCookie.name, createAdminToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: adminCookie.maxAge,
    });
    return response;
  } catch (error) {
    console.error("[API admin/session]", error);
    return NextResponse.json(
      { error: "Authentification indisponible. Vérifiez la configuration serveur." },
      { status: 503 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(adminCookie.name, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
