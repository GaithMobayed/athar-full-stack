import http from "@/lib/http/client";
import type { QrCode, QrCodeCreateInput, QrCodeUpdateInput } from "@@/lib/types/qr";

interface QrListResponse {
  success: boolean;
  data: { qrCodes: QrCode[] };
}

interface QrSingleResponse {
  success: boolean;
  data: { qrCode: QrCode };
}

export const qrApi = {
  list: () =>
    http.get<QrListResponse>("/admin/qr").then((r) => r.data.data.qrCodes),

  create: (input: QrCodeCreateInput) =>
    http.post<QrSingleResponse>("/admin/qr", input).then((r) => r.data.data.qrCode),

  update: (id: string, input: QrCodeUpdateInput) =>
    http
      .patch<QrSingleResponse>(`/admin/qr/${encodeURIComponent(id)}`, input)
      .then((r) => r.data.data.qrCode),

  delete: (id: string) =>
    http.delete(`/admin/qr/${encodeURIComponent(id)}`).then((r) => r.data),
};
