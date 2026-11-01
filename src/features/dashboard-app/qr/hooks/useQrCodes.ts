import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { QrCodeCreateInput, QrCodeUpdateInput } from "@@/lib/types/qr";
import { qrApi } from "../api/qrApi";

const QR_KEY = ["admin", "qr-codes"] as const;

export function useQrCodes(page: number, search: string) {
  return useQuery({
    queryKey: [...QR_KEY, page, search],
    queryFn: () => qrApi.list({ page, limit: 10, search }),
  });
}

export function useCreateQrCode() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: QrCodeCreateInput) => qrApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QR_KEY }),
  });
}

export function useUpdateQrCode() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: QrCodeUpdateInput }) =>
      qrApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QR_KEY }),
  });
}

export function useDeleteQrCode() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => qrApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QR_KEY }),
  });
}
