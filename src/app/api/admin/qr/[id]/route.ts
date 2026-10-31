import { withAuth } from "@server/auth/withAuth";
import {
  badRequest,
  notFound,
  ok,
  serverError,
} from "@server/api/response";
import {
  deleteQrCode,
  updateQrCode,
  QrServiceError,
} from "@server/qr/service";
import { qrUpdateSchema } from "@@/lib/validations/qr";

export const dynamic = "force-dynamic";

export const PATCH = withAuth(async (request, context) => {
  try {
    const { id } = await context.params;

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest("صيغة الطلب غير صالحة.");
    }

    const parsed = qrUpdateSchema.safeParse(body);
    if (!parsed.success) {
      const message = parsed.error.errors[0]?.message ?? "بيانات غير صالحة.";
      return badRequest(message);
    }

    const qr = await updateQrCode(id, parsed.data);
    return ok({ qrCode: qr });
  } catch (error) {
    if (error instanceof QrServiceError) {
      return error.status === 404
        ? notFound(error.message)
        : badRequest(error.message);
    }
    console.error("[qr] PATCH /api/admin/qr/:id", error);
    return serverError("تعذّر تحديث رمز QR.");
  }
}, "admin");

export const DELETE = withAuth(async (_request, context) => {
  try {
    const { id } = await context.params;
    await deleteQrCode(id);
    return ok({ id });
  } catch (error) {
    if (error instanceof QrServiceError) {
      return error.status === 404
        ? notFound(error.message)
        : badRequest(error.message);
    }
    console.error("[qr] DELETE /api/admin/qr/:id", error);
    return serverError("تعذّر حذف رمز QR.");
  }
}, "admin");
