import { NextResponse } from "next/server";

import { getNotionPublications } from "@/lib/notion/publications";
import { updateFeedOrder } from "@/lib/notion/updateFeed";

export async function GET() {
  const publications = await getNotionPublications();

  return NextResponse.json(publications);
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();

    console.log("PATCH recibido:", body);

    if (!Array.isArray(body)) {
      return NextResponse.json(
        { error: "Expected an array of publications" },
        { status: 400 }
      );
    }

    await updateFeedOrder(body);

    console.log("✅ Notion actualizado correctamente");

    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    console.error("❌ Error al actualizar Notion:", error);

    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}