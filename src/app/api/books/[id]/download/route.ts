import { withAuth } from "@server/auth/withAuth";
import { bookErrorResponse } from "@server/books/http";
import { incrementDownload, readBookAsset } from "@server/books/service";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export const GET = withAuth(async (_request, { params }) => {
  try {
    const { id } = await params;
    const asset = await readBookAsset(id, "pdf");
    void incrementDownload(id);
    const encodedFileName = encodeURIComponent(asset.fileName).replace(
      /['()*]/g,
      (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
    );
    return new NextResponse(asset.contents, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename*=UTF-8''${encodedFileName}`,
        "Content-Length": asset.contents.byteLength.toString(),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return bookErrorResponse(error, "GET /api/books/:id/download");
  }
}, "any");
