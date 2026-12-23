import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hasAdminSession } from "@/lib/admin-auth";

const imageTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const videoTypes = ["video/mp4", "video/webm", "video/quicktime"];
const payloadSchema = z.enum(["image", "video"]);

export async function POST(request: Request) {
  const blobToken =
    process.env.MARC_BLOB_READ_WRITE_TOKEN ??
    process.env.BLOB_READ_WRITE_TOKEN;
  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: "Requête d’import invalide." }, { status: 400 });
  }

  if (
    body.type === "blob.generate-client-token" &&
    !(await hasAdminSession())
  ) {
    return NextResponse.json(
      { error: "Connectez-vous au tableau de bord pour importer des médias." },
      { status: 401 }
    );
  }

  try {
    const response = await handleUpload({
      body,
      request,
      token: blobToken,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!(await hasAdminSession())) {
          throw new Error("Connectez-vous au tableau de bord pour importer des médias.");
        }
        const purpose = payloadSchema.safeParse(clientPayload);
        if (!purpose.success || !pathname.startsWith("portfolio/")) {
          throw new Error("Type de fichier ou chemin d’import invalide.");
        }
        const isVideo = purpose.data === "video";
        return {
          allowedContentTypes: isVideo ? videoTypes : imageTypes,
          maximumSizeInBytes: isVideo ? 500 * 1024 * 1024 : 12 * 1024 * 1024,
          addRandomSuffix: true,
          tokenPayload: purpose.data,
        };
      },
    });
    return NextResponse.json(response);
  } catch (error) {
    console.error("[API media/upload]", error);
    const message = error instanceof Error ? error.message : "Import impossible.";
    const status = message.includes("Connectez-vous") ? 401 : 400;
    return NextResponse.json(
      {
        error: blobToken
          ? message
          : "Le stockage média n’est pas encore configuré. Ajoutez un Blob Store Vercel et sa variable BLOB_READ_WRITE_TOKEN.",
      },
      { status: process.env.BLOB_READ_WRITE_TOKEN ? status : 503 }
    );
  }
}
