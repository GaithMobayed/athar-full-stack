import { badRequest, validationError } from "@server/api/response";
import { bookFieldsSchema } from "@@/lib/validations/books";

export type ParsedBookForm =
  | {
      success: true;
      fields: {
        title: string;
        description: string;
        author: string;
        category: string;
      };
      pdfFile?: File;
      coverFile?: File;
    }
  | { success: false; response: ReturnType<typeof badRequest> };

function getUpload(
  formData: FormData,
  fieldName: string,
):
  | { success: true; file?: File }
  | { success: false; response: ReturnType<typeof badRequest> } {
  const value = formData.get(fieldName);
  if (value === null || (value instanceof File && value.size === 0)) {
    return { success: true };
  }
  if (!(value instanceof File)) {
    return {
      success: false,
      response: badRequest(`حقل الملف "${fieldName}" غير صالح.`),
    };
  }
  return { success: true, file: value };
}

export function parseBookFormData(
  formData: FormData,
  requirePdf: boolean,
): ParsedBookForm {
  const fields = bookFieldsSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    author: formData.get("author"),
    category: formData.get("category"),
  });
  if (!fields.success) {
    return { success: false, response: validationError(fields.error) };
  }

  const pdf = getUpload(formData, "pdf");
  if (!pdf.success) return pdf;

  const cover = getUpload(formData, "cover");
  if (!cover.success) return cover;

  if (requirePdf && !pdf.file) {
    return {
      success: false,
      response: badRequest("ملف الكتاب بصيغة PDF مطلوب."),
    };
  }

  return {
    success: true,
    fields: fields.data,
    ...(pdf.file ? { pdfFile: pdf.file } : {}),
    ...(cover.file ? { coverFile: cover.file } : {}),
  };
}
