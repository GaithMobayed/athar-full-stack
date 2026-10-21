"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "@@/components/ui/input";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import { useAdminLogin } from "../hooks/useAdminLogin";
import { useAuthStore } from "@/lib/store/authStore";
import { adminLoginFormSchema } from "./config";
import { adminLoginFormPropsType } from "./types";



type FormValues = z.infer<typeof adminLoginFormSchema>;

export default function AdminLoginForm({}:adminLoginFormPropsType) {
  const { mutate: login, isPending, error } = useAdminLogin();
  const lastEmail = useAuthStore((s) => s.lastEmail);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(adminLoginFormSchema),
    defaultValues: { email: lastEmail ?? "" },
  });

  const errorMessage = (() => {
    if (!error) return null;
    const data = (error as { response?: { data?: { message?: string } } })
      ?.response?.data;
    return data?.message ?? "حدث خطأ، يرجى المحاولة مجدداً";
  })();

  return (
    <form
      onSubmit={handleSubmit((v) => login(v))}
      className="flex flex-col gap-5"
      noValidate
    >
      {errorMessage && <Alert type="error" message={errorMessage} />}

      <Input
        label="البريد الإلكتروني"
        type="email"
        autoComplete="email"
        placeholder="admin@athar.com"
        required
        error={errors.email?.message}
        {...register("email")}
      />

      <Input
        label="كلمة المرور"
        type="password"
        autoComplete="current-password"
        placeholder="••••••••"
        required
        error={errors.password?.message}
        {...register("password")}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={isPending}
      >
        {isPending ? "جارٍ تسجيل الدخول…" : "دخول لوحة التحكم"}
      </Button>
    </form>
  );
}
