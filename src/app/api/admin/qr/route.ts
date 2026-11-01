import { withAuth } from "@server/auth/withAuth";
import { badRequest, created, ok, serverError } from "@server/api/response";
import { parsePaginationParams } from "@server/api/pagination";
import { createQrCode, listQrCodes, QrServiceError } from "@server/qr/service";
import { qrCreateSchema } from "@@/lib/validations/qr";

export const dynamic = "force-dynamic";

export const GET = withAuth(async (request) => {
  const pagination = parsePaginationParams(request.nextUrl.searchParams, 10);
  if (typeof pagination === "string") return badRequest(pagination);

  try {
    const result = await listQrCodes(pagination);
    return ok({ qrCodes: result.items, pagination: result.pagination });
  } catch (error) {
    console.error("[qr] GET /api/admin/qr", error);
    return serverError("تعذّر تحميل رموز QR.");
  }
}, "admin");

export const POST = withAuth(async (request) => {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest("صيغة الطلب غير صالحة.");
    }

    const parsed = qrCreateSchema.safeParse(body);
    if (!parsed.success) {
      const message = parsed.error.errors[0]?.message ?? "بيانات غير صالحة.";
      return badRequest(message);
    }

    const qr = await createQrCode(parsed.data);
    return created({ qrCode: qr });
  } catch (error) {
    if (error instanceof QrServiceError) {
      return badRequest(error.message);
    }
    console.error("[qr] POST /api/admin/qr", error);
    return serverError("تعذّر إنشاء رمز QR.");
  }
}, "admin");
