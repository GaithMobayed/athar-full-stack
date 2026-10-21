"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "@@/components/ui/input";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import { useRegister } from "../../hooks/useRegister";
import { registerFormschema } from "./config";
import { registerFormPropsType } from "./types";

type FormValues = z.infer<typeof registerFormschema>;

export default function RegisterForm({}: registerFormPropsType) {
  const { mutate: register, isPending, error } = useRegister();

  const {
    register: field,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(registerFormschema) });

  const errorMessage = (() => {
    if (!error) return null;
    const data = (error as { response?: { data?: { message?: string } } })
      ?.response?.data;
    return data?.message ?? "حدث خطأ، يرجى المحاولة مجدداً";
  })();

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
