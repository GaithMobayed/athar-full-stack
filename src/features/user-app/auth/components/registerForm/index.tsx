"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "@@/components/ui/input";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import { useRegister } from "../../hooks/useRegister";
import { getFormErrorMessage } from "@/lib/getErrorMessage";

const registerFormSchema = z
  .object({
    name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    password: z.string().min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
    confirmPassword: z.string().min(1, "تأكيد كلمة المرور مطلوب"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof registerFormSchema>;

export default function RegisterForm() {
  const { mutate: register, isPending, error } = useRegister();

  const {
    register: field,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(registerFormSchema) });

  const errorMessage = getFormErrorMessage(error);

  const onSubmit = ({ name, email, password }: FormValues) =>
    register({ name, email, password });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      {errorMessage && <Alert type="error" message={errorMessage} />}

      <Input
        label="الاسم الكامل"
        type="text"
        autoComplete="name"
        placeholder="محمد عبدالله"
        required
        error={errors.name?.message}
        {...field("name")}
      />

      <Input
        label="البريد الإلكتروني"
        type="email"
        autoComplete="email"
        placeholder="example@athar.com"
        required
        error={errors.email?.message}
        {...field("email")}
      />

      <Input
        label="كلمة المرور"
        type="password"
        autoComplete="new-password"
        placeholder="••••••••"
        required
        error={errors.password?.message}
        {...field("password")}
      />

      <Input
        label="تأكيد كلمة المرور"
        type="password"
        autoComplete="new-password"
        placeholder="••••••••"
        required
        error={errors.confirmPassword?.message}
        {...field("confirmPassword")}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={isPending}
      >
        {isPending ? "جارٍ إنشاء الحساب…" : "إنشاء حساب"}
      </Button>
    </form>
  );
}
