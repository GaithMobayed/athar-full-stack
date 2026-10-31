"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@@/components/ui/input";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import { useLogin } from "../../hooks/useLogin";
import { useAuthStore } from "@/lib/store/authStore";
import { getFormErrorMessage } from "@/lib/getErrorMessage";
import { loginFormSchema } from "./config";
import z from "zod";

export default function LoginForm() {
  const { mutate: login, isPending, error } = useLogin();

  const lastEmail = useAuthStore((s) => s.lastEmail);

  type LoginFormValues = z.infer<typeof loginFormSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: lastEmail ?? "" },
  });

  const errorMessage = getFormErrorMessage(error);

  return (
    <form
      onSubmit={handleSubmit((values) => login(values))}
      className="flex flex-col gap-5"
      noValidate
    >
      {errorMessage && <Alert type="error" message={errorMessage} />}

      <Input
        label="البريد الإلكتروني"
        type="email"
        autoComplete="email"
        placeholder="example@athar.com"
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
        {isPending ? "جارٍ تسجيل الدخول…" : "تسجيل الدخول"}
      </Button>
    </form>
  );
}
