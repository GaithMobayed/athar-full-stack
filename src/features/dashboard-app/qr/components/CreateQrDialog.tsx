"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { X } from "lucide-react";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import Input from "@@/components/ui/input";
import type { QrCode } from "@@/lib/types/qr";
import { qrCreateSchema, type QrCreateInput } from "@@/lib/validations/qr";

interface CreateQrDialogProps {
  qrCode?: QrCode;
  onClose: () => void;
  onSave: (values: QrCreateInput) => Promise<void>;
  isSaving: boolean;
  saveError?: string;
}

export default function CreateQrDialog({
  qrCode,
  onClose,
  onSave,
  isSaving,
  saveError,
}: CreateQrDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isEditing = Boolean(qrCode);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<QrCreateInput>({
    resolver: zodResolver(qrCreateSchema),
    defaultValues: {
      label: qrCode?.label ?? "",
      destinationUrl: qrCode?.destinationUrl ?? "",
    },
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  const onValid = async (values: QrCreateInput) => {
    try {
      await onSave(values);
    } catch (error) {
      const message = isAxiosError<{ message?: string }>(error)
        ? (error.response?.data?.message ?? "تعذّر الحفظ. حاول مرة أخرى.")
        : "تعذّر الحفظ. حاول مرة أخرى.";
      setError("root", { message });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="qr-dialog-title"
      onClose={() => { if (!dialogRef.current?.open) onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-surface p-0 text-ink shadow-raised backdrop:bg-ink/50"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
        <div>
          <h2 id="qr-dialog-title" className="text-xl font-bold text-ink">
            {isEditing ? "تعديل رمز QR" : "إضافة رمز QR جديد"}
          </h2>
          <p className="mt-1 text-sm text-body">
            {isEditing
              ? "يمكنك تغيير الاسم أو رابط الوجهة في أي وقت. رمز QR المطبوع لن يتغير."
              : "سيتم توليد رمز QR دائم. يمكنك تغيير رابط الوجهة لاحقاً دون إعادة طباعة الرمز."}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="rounded-lg p-2 text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <X aria-hidden className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onValid)} className="space-y-5 p-5 sm:p-7" noValidate>
        {(errors.root?.message ?? saveError) && (
          <Alert type="error" message={errors.root?.message ?? saveError ?? ""} />
        )}

        <Input
          id="qr-label"
          label="اسم الرمز"
          required
          maxLength={120}
          placeholder="مثال: كتيب المناسك"
          error={errors.label?.message}
          {...register("label")}
        />

        <Input
          id="qr-url"
          label="رابط الوجهة"
          required
          type="url"
          dir="ltr"
          placeholder="https://example.com/video"
          error={errors.destinationUrl?.message}
          {...register("destinationUrl")}
        />

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
          <Button type="button" variant="ghost" size="md" onClick={onClose}>
            إلغاء
          </Button>
          <Button type="submit" size="md" loading={isSaving}>
            {isEditing ? "حفظ التعديلات" : "إنشاء رمز QR"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
