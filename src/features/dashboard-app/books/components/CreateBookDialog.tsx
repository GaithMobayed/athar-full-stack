"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { X } from "lucide-react";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import Input from "@@/components/ui/input";
import { BookCover } from "@@/components/BookCard";
import type { Book, BookWriteInput } from "@@/lib/types/book";
import {
  bookFieldsSchema,
  type BookFieldsInput,
} from "@@/lib/validations/books";

interface CreateBookDialogProps {
  book?: Book;
  onClose: () => void;
  onSave: (values: BookWriteInput) => Promise<void>;
  isSaving: boolean;
}

export default function CreateBookDialog({
  book,
  onClose,
  onSave,
  isSaving,
}: CreateBookDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pdfFile, setPdfFile] = useState<File | undefined>();
  const [coverFile, setCoverFile] = useState<File | undefined>();
  const [coverPreview, setCoverPreview] = useState<string>();
  const coverPreviewRef = useRef<string | undefined>(undefined);
  const [validationError, setValidationError] = useState("");
  const isEditing = Boolean(book);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookFieldsInput>({
    resolver: zodResolver(bookFieldsSchema),
    defaultValues: {
      title: book?.title ?? "",
      description: book?.description ?? "",
      author: book?.author ?? "",
      category: book?.category ?? "",
    },
  });
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(
    () => () => {
      if (coverPreviewRef.current) URL.revokeObjectURL(coverPreviewRef.current);
    },
    [],
  );

  const handleCoverChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (coverPreviewRef.current) {
      URL.revokeObjectURL(coverPreviewRef.current);
      coverPreviewRef.current = undefined;
    }

    const file = event.target.files?.[0];
    setCoverFile(file);
    setCoverPreview(undefined);
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      coverPreviewRef.current = previewUrl;
      setCoverPreview(previewUrl);
    }
    setValidationError("");
  };

  const onValid = async (fields: BookFieldsInput) => {
    if (!isEditing && !pdfFile) {
      setValidationError("ملف الكتاب بصيغة PDF مطلوب.");
      return;
    }
    if (pdfFile && pdfFile.type !== "application/pdf") {
      setValidationError("يجب أن يكون ملف الكتاب بصيغة PDF.");
      return;
    }
    if (pdfFile && pdfFile.size > 50 * 1024 * 1024) {
      setValidationError("يجب ألا يتجاوز حجم ملف PDF ‏50 ميجابايت.");
      return;
    }
    if (
      coverFile &&
      !["image/jpeg", "image/png", "image/webp"].includes(coverFile.type)
    ) {
      setValidationError("يجب أن تكون صورة الغلاف بصيغة JPG أو PNG أو WebP.");
      return;
    }
    if (coverFile && coverFile.size > 5 * 1024 * 1024) {
      setValidationError("يجب ألا يتجاوز حجم صورة الغلاف 5 ميجابايت.");
      return;
    }

    setValidationError("");
    try {
      await onSave({
        ...fields,
        ...(pdfFile ? { pdfFile } : {}),
        ...(coverFile ? { coverFile } : {}),
      });
    } catch (error) {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;
      setValidationError(message ?? "تعذر حفظ بيانات الكتاب. حاول مرة أخرى.");
    }
  };

  const coverImage = coverPreview ?? book?.coverUrl ?? undefined;

  const handleDialogClose = () => {
    if (!dialogRef.current?.open) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="create-book-title"
      onClose={handleDialogClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-ink shadow-raised backdrop:bg-ink/50"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
        <div>
          <h2 id="create-book-title" className="text-xl font-bold text-ink">
            {isEditing ? "تعديل بيانات الكتاب" : "إضافة كتاب جديد"}
          </h2>
          <p className="mt-1 text-sm text-body">
            {isEditing
              ? "حدّث معلومات الكتاب أو استبدل الملفات الاختيارية."
              : "أضف معلومات الكتاب واختر ملفاتًا للمعاينة إن رغبت."}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="rounded-lg p-2 text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <form
        onSubmit={handleSubmit(onValid)}
        className="space-y-5 p-5 sm:p-7"
        noValidate
      >
        {validationError && (
          <Alert type="error" message={validationError} />
        )}

        <Input
          id="book-name"
          label="اسم الكتاب"
          required
          maxLength={200}
          placeholder="مثال: رحلة في طلب العلم"
          error={errors.title?.message}
          {...register("title")}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            id="book-author"
            label="المؤلف"
            required
            maxLength={120}
            error={errors.author?.message}
            {...register("author")}
          />
          <Input
            id="book-category"
            label="التصنيف"
            maxLength={100}
            placeholder="غير مصنف"
            error={errors.category?.message}
            {...register("category")}
          />
        </div>

        <div>
          <label
            htmlFor="book-description"
            className="mb-1 block text-sm font-medium text-ink"
          >
            وصف الكتاب
            <span className="mr-1 text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="book-description"
            rows={4}
            required
            maxLength={10000}
            placeholder="اكتب نبذة مختصرة عن الكتاب"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "book-description-error" : undefined
            }
            {...register("description")}
            className="w-full resize-y rounded-lg border border-line bg-surface px-3 py-2.5 text-sm leading-relaxed text-ink placeholder:text-muted outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          {errors.description?.message && (
            <p
              id="book-description-error"
              className="mt-1 text-xs text-danger"
              role="alert"
            >
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-pdf"
              className="mb-1 block text-sm font-medium text-ink"
            >
              ملف الكتاب (PDF)
              {isEditing ? null : (
                <span className="mr-1 text-danger" aria-hidden="true">
                  *
                </span>
              )}
            </label>
            <input
              id="book-pdf"
              name="pdf"
              type="file"
              required={!isEditing}
              accept="application/pdf,.pdf"
              onChange={(event) => {
                setPdfFile(event.target.files?.[0]);
                setValidationError("");
              }}
              className="block w-full rounded-lg border border-line bg-surface text-sm text-body outline-none transition-colors file:ml-3 file:border-0 file:bg-brand-subtle file:px-3 file:py-2.5 file:font-medium file:text-brand-strong hover:file:bg-brand-border focus-visible:ring-2 focus-visible:ring-brand"
            />
            <p className="mt-1 text-xs text-body">
              {pdfFile?.name ??
                (isEditing
                  ? book?.pdfFileName || "ملف اختياري"
                  : "مطلوب، بحد أقصى 50 ميجابايت")}
            </p>
          </div>
          <div>
            <label
              htmlFor="book-cover"
              className="mb-1 block text-sm font-medium text-ink"
            >
              صورة الغلاف
              <span className="mr-1 text-danger" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="book-cover"
              name="cover"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleCoverChange}
              className="block w-full rounded-lg border border-line bg-surface text-sm text-body outline-none transition-colors file:ml-3 file:border-0 file:bg-brand-subtle file:px-3 file:py-2.5 file:font-medium file:text-brand-strong hover:file:bg-brand-border focus-visible:ring-2 focus-visible:ring-brand"
            />
            <p className="mt-1 text-xs text-body">
              {coverFile?.name ??
                (isEditing
                  ? book?.coverFileName || "يمكنك الإبقاء على الغلاف الحالي"
                  : "ملف اختياري: JPG أو PNG أو WebP، بحد أقصى 5 ميجابايت")}
            </p>
          </div>
        </div>

        {coverImage && (
          <div className="flex items-center gap-4 rounded-xl border border-line bg-canvas p-3">
            <BookCover
              title={book?.title || "معاينة الغلاف"}
              coverImage={coverImage}
              className="w-20 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">معاينة الغلاف</p>
              <p className="mt-1 truncate text-xs text-muted">
                {coverFile?.name ?? book?.coverFileName}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={onClose}
          >
            إلغاء
          </Button>
          <Button type="submit" size="md" loading={isSaving}>
            {isEditing ? "حفظ التعديلات" : "إضافة الكتاب"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
