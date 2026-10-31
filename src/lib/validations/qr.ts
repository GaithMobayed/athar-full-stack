import { z } from "zod";

export const qrCreateSchema = z.object({
  label: z
    .string({ required_error: "الاسم مطلوب." })
    .trim()
    .min(1, "الاسم مطلوب.")
    .max(120, "الاسم طويل جداً (الحد الأقصى 120 حرفاً)."),
  destinationUrl: z
    .string({ required_error: "رابط الوجهة مطلوب." })
    .trim()
    .url("يجب أن يكون رابطاً صحيحاً.")
    .max(2048, "الرابط طويل جداً."),
});

export const qrUpdateSchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, "الاسم مطلوب.")
    .max(120, "الاسم طويل جداً.")
    .optional(),
  destinationUrl: z
    .string()
    .trim()
    .url("يجب أن يكون رابطاً صحيحاً.")
    .max(2048, "الرابط طويل جداً.")
    .optional(),
});

export type QrCreateInput = z.infer<typeof qrCreateSchema>;
export type QrUpdateInput = z.infer<typeof qrUpdateSchema>;
