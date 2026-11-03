import { z } from "zod";

export const bookFieldsSchema = z.object({
  title: z.string().trim().min(1, "اسم الكتاب مطلوب").max(200),
  description: z.string().trim().min(1, "وصف الكتاب مطلوب").max(10000),
  author: z.string().trim().min(1, "اسم المؤلف مطلوب").max(120),
  category: z.string().trim().max(100),
});

export type BookFieldsInput = z.infer<typeof bookFieldsSchema>;
