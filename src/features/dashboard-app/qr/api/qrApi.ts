import http from "@/lib/http/client";
import type { QrCode, QrCodeCreateInput, QrCodeUpdateInput } from "@@/lib/types/qr";
import type { PaginatedResult } from "@@/lib/types/pagination";

interface QrListResponse {
  success: boolean;
  data: {
    qrCodes: QrCode[];
    pagination: PaginatedResult<QrCode>["pagination"];
  };
}

export interface QrCodesPage {
  items: QrCode[];
  pagination: PaginatedResult<QrCode>["pagination"];
}

interface QrSingleResponse {
  success: boolean;
  data: { qrCode: QrCode };
}

export const qrApi = {
  list: (params: { page: number; limit: number; search: string }) =>
    http.get<QrListResponse>("/admin/qr", { params }).then((r) => ({
      items: r.data.data.qrCodes,
      pagination: r.data.data.pagination,
    })),

  create: (input: QrCodeCreateInput) =>
    http.post<QrSingleResponse>("/admin/qr", input).then((r) => r.data.data.qrCode),

  update: (id: string, input: QrCodeUpdateInput) =>
    http
      .patch<QrSingleResponse>(`/admin/qr/${encodeURIComponent(id)}`, input)
      .then((r) => r.data.data.qrCode),

  delete: (id: string) =>
    http.delete(`/admin/qr/${encodeURIComponent(id)}`).then((r) => r.data),
};
