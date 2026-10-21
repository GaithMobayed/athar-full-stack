"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "@@/components/ui/input";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import { useCreateAdmin } from "../hooks/useAdmins";

const schema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  onSuccess?: () => void;
}

export default function CreateAdminForm({ onSuccess }: Props) {
  const {
    mutate: createAdmin,
    isPending,
    error,
    isSuccess,
    reset,
  } = useCreateAdmin();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: resetForm,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const errorMessage = (() => {
    if (!error) return null;
    const data = (error as { response?: { data?: { message?: string } } })
      ?.response?.data;
    return data?.message ?? "حدث خطأ، يرجى المحاولة مجدداً";
  })();

  const handleSuccess = () => {
    resetForm();
    reset();
    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit((v) =>
        createAdmin(v, { onSuccess: handleSuccess }),
      )}
      className="flex flex-col gap-5"
      noValidate
    >
      {errorMessage && <Alert type="error" message={errorMessage} />}
      {isSuccess && (
        <Alert type="success" message="تم إنشاء حساب المشرف بنجاح" />
      )}

      <Input
        label="الاسم الكامل"
        type="text"
        autoComplete="off"
        placeholder="اسم المشرف"
        required
        error={errors.name?.message}
        {...register("name")}
      />

      <Input
        label="البريد الإلكتروني"
        type="email"
        autoComplete="off"
        placeholder="admin@athar.com"
        required
        error={errors.email?.message}
        {...register("email")}
      />

      <Input
        label="كلمة المرور"
        type="password"
        autoComplete="new-password"
        placeholder="••••••••"
        required
        error={errors.password?.message}
        {...register("password")}
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        fullWidth
        loading={isPending}
      >
        {isPending ? "جارٍ الإنشاء…" : "إنشاء مشرف"}
      </Button>
    </form>
  );
}
