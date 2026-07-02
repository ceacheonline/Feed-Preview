import { NextResponse } from "next/server";
import { getNotionPublications } from "@/lib/notion/publications";

export async function GET() {
  try {
    const publications = await getNotionPublications();

    return NextResponse.json({
      ok: true,
      total: publications.length,
      publications,
    });
  } catch (error: unknown) {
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