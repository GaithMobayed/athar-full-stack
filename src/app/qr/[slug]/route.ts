import { NextResponse } from "next/server";
import { resolveQrCode } from "@server/qr/service";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;

    if (!/^[a-z0-9]{8}$/.test(slug)) {
      return new NextResponse("رمز QR غير صالح.", { status: 404 });
    }

    const destinationUrl = await resolveQrCode(slug);

    if (!destinationUrl) {
      return new NextResponse("رمز QR غير موجود.", { status: 404 });
    }

    return NextResponse.redirect(destinationUrl, { status: 302 });
  } catch (error) {
    console.error("[qr] redirect error", error);
    return new NextResponse("حدث خطأ في الخادم.", { status: 500 });
  }
}
