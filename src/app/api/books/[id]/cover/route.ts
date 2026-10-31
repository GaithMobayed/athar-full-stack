import { bookErrorResponse } from "@server/books/http";
import { readBookAsset } from "@server/books/service";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const asset = await readBookAsset(id, "cover");
    return new NextResponse(asset.contents, {
      headers: {
        "Content-Type": asset.contentType,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return bookErrorResponse(error, "GET /api/books/:id/cover");
  }
}
