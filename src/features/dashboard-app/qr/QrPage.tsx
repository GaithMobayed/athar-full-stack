"use client";

import { useState } from "react";
import { Plus, QrCode } from "lucide-react";
import Alert from "@@/components/ui/alert";
import Button from "@@/components/ui/button";
import type { QrCode as QrCodeType } from "@@/lib/types/qr";
import type { QrCreateInput } from "@@/lib/validations/qr";
import { getErrorMessage } from "@/lib/getErrorMessage";
import {
  useCreateQrCode,
  useDeleteQrCode,
  useQrCodes,
  useUpdateQrCode,
} from "./hooks/useQrCodes";
import CreateQrDialog from "./components/CreateQrDialog";
import QrPreviewDialog from "./components/QrPreviewDialog";
import QrCodesTable from "./components/QrCodesTable";

export default function QrPage() {
  const qrQuery = useQrCodes();
  const createQr = useCreateQrCode();
  const updateQr = useUpdateQrCode();
  const deleteQr = useDeleteQrCode();

  const [formQr, setFormQr] = useState<QrCodeType | null | undefined>(undefined);
  const [previewQr, setPreviewQr] = useState<QrCodeType | null>(null);
  const [deleteError, setDeleteError] = useState("");

  const baseUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  const handleSave = async (values: QrCreateInput) => {
    if (formQr) {
      await updateQr.mutateAsync({ id: formQr.id, input: values });
    } else {
      await createQr.mutateAsync(values);
    }
    setFormQr(undefined);
  };

  const handleDelete = async (qr: QrCodeType) => {
    if (!window.confirm(`هل تريد حذف رمز QR "${qr.label}"؟ لا يمكن التراجع عن هذا الإجراء.`))
      return;
    setDeleteError("");
    try {
      await deleteQr.mutateAsync(qr.id);
    } catch (error) {
      setDeleteError(getErrorMessage(error));
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-subtle">
              <QrCode aria-hidden className="h-5 w-5 text-brand-strong" strokeWidth={1.75} />
            </span>
            <h1 className="text-2xl font-extrabold text-ink">فيديوهات QR</h1>
          </div>
          <p className="mt-2 text-sm text-body">
            أنشئ رموز QR دائمة وعدّل روابطها في أي وقت دون الحاجة لإعادة طباعة الرمز.
          </p>
        </div>
        <Button
          type="button"
          size="md"
          onClick={() => setFormQr(null)}
        >
          <Plus aria-hidden className="h-4 w-4" />
          إضافة رمز QR
        </Button>
      </div>

      <div className="rounded-xl border border-brand-border bg-brand-surface px-5 py-4">
        <p className="text-sm font-semibold text-brand-strong">كيف يعمل؟</p>
        <p className="mt-1 text-sm leading-relaxed text-body">
          كل رمز QR يشير إلى رابط دائم من النوع{" "}
          <span className="font-mono text-xs text-ink">{baseUrl}/qr/[رمز]</span>.
          يمكنك تغيير رابط الوجهة في أي وقت وسيظل الرمز المطبوع يعمل بشكل صحيح.
        </p>
      </div>

      {qrQuery.isError && (
        <Alert type="error" message={getErrorMessage(qrQuery.error)} />
      )}

      {qrQuery.isLoading ? (
        <p className="py-12 text-center text-sm text-muted" role="status">
          جارٍ تحميل رموز QR…
        </p>
      ) : (
        <QrCodesTable
          qrCodes={qrQuery.data ?? []}
          deletingId={deleteQr.variables ?? undefined}
          deleteError={deleteError}
          onPreview={setPreviewQr}
          onEdit={(qr) => setFormQr(qr)}
          onDelete={(qr) => void handleDelete(qr)}
        />
      )}

      {formQr !== undefined && (
        <CreateQrDialog
          key={formQr?.id ?? "new-qr"}
          qrCode={formQr ?? undefined}
          onClose={() => setFormQr(undefined)}
          onSave={handleSave}
          isSaving={createQr.isPending || updateQr.isPending}
        />
      )}

      {previewQr && (
        <QrPreviewDialog
          key={previewQr.id}
          qrCode={previewQr}
          baseUrl={baseUrl}
          onClose={() => setPreviewQr(null)}
        />
      )}
    </div>
  );
}
