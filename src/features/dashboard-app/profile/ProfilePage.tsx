"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User } from "lucide-react";
import Button from "@@/components/ui/button";
import Input from "@@/components/ui/input";
import Alert from "@@/components/ui/alert";
import { getErrorMessage } from "@/lib/getErrorMessage";
import { useProfile, useUpdateProfile } from "./hooks/useProfile";


const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "الاسم يجب أن يكون حرفين على الأقل.")
    .max(80, "الاسم طويل جداً."),
  email: z
    .string()
    .trim()
    .email("يجب أن يكون البريد الإلكتروني صحيحاً.")
    .toLowerCase(),
});

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل.")
      .max(128, "كلمة المرور طويلة جداً."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين.",
    path: ["confirmPassword"],
  });

type ProfileInput = z.infer<typeof profileSchema>;
type PasswordInput = z.infer<typeof passwordSchema>;



export default function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();

  const {
    register: regProfile,
    handleSubmit: submitProfile,
    reset: resetProfile,
    formState: { errors: profileErrors, isDirty: profileDirty, isSubmitSuccessful: profileSaved },
    setError: setProfileError,
    clearErrors: clearProfileErrors,
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "" },
  });

  useEffect(() => {
    if (profile) {
      resetProfile({ name: profile.name, email: profile.email });
    }
  }, [profile, resetProfile]);

  const onSaveProfile = async (values: ProfileInput) => {
    clearProfileErrors();
    try {
      await updateProfile.mutateAsync(values);
      resetProfile(values);
    } catch (error) {
      setProfileError("root", { message: getErrorMessage(error) });
    }
  };

  const {
    register: regPassword,
    handleSubmit: submitPassword,
    reset: resetPassword,
    formState: { errors: passwordErrors, isSubmitSuccessful: passwordSaved },
    setError: setPasswordError,
    clearErrors: clearPasswordErrors,
  } = useForm<PasswordInput>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSavePassword = async (values: PasswordInput) => {
    clearPasswordErrors();
    try {
      await updateProfile.mutateAsync({ password: values.password });
      resetPassword();
    } catch (error) {
      setPasswordError("root", { message: getErrorMessage(error) });
    }
  };


  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-subtle">
          <User aria-hidden className="h-6 w-6 text-brand-strong" strokeWidth={1.75} />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-ink">الملف الشخصي</h1>
          <p className="mt-0.5 text-sm text-body">
            عدّل بياناتك الشخصية أو غيّر كلمة المرور.
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
        <h2 className="mb-5 text-base font-bold text-ink">البيانات الشخصية</h2>

        {isLoading ? (
          <div className="space-y-4">
            <div className="h-10 animate-pulse rounded-lg bg-brand-subtle" />
            <div className="h-10 animate-pulse rounded-lg bg-brand-subtle" />
          </div>
        ) : (
          <form onSubmit={submitProfile(onSaveProfile)} noValidate className="space-y-5">
            {profileErrors.root?.message && (
              <Alert type="error" message={profileErrors.root.message} />
            )}
            {profileSaved && !profileErrors.root && !updateProfile.isPending && (
              <Alert type="success" message="تم حفظ التغييرات بنجاح." />
            )}

            <Input
              id="profile-name"
              label="الاسم"
              required
              maxLength={80}
              error={profileErrors.name?.message}
              {...regProfile("name")}
            />

            <Input
              id="profile-email"
              label="البريد الإلكتروني"
              required
              type="email"
              dir="ltr"
              error={profileErrors.email?.message}
              {...regProfile("email")}
            />

            <div className="flex justify-end border-t border-line pt-5">
              <Button
                type="submit"
                size="md"
                loading={updateProfile.isPending}
                disabled={!profileDirty}
              >
                حفظ التغييرات
              </Button>
            </div>
          </form>
        )}
      </section>

      <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
        <h2 className="mb-1 text-base font-bold text-ink">تغيير كلمة المرور</h2>
        <p className="mb-5 text-sm text-body">
          اترك الحقول فارغة إذا لم تكن تريد تغيير كلمة مرورك.
        </p>

        <form onSubmit={submitPassword(onSavePassword)} noValidate className="space-y-5">
          {passwordErrors.root?.message && (
            <Alert type="error" message={passwordErrors.root.message} />
          )}
          {passwordSaved && !passwordErrors.root && !updateProfile.isPending && (
            <Alert type="success" message="تم تغيير كلمة المرور بنجاح." />
          )}

          <Input
            id="new-password"
            label="كلمة المرور الجديدة"
            type="password"
            autoComplete="new-password"
            required
            error={passwordErrors.password?.message}
            {...regPassword("password")}
          />

          <Input
            id="confirm-password"
            label="تأكيد كلمة المرور"
            type="password"
            autoComplete="new-password"
            required
            error={passwordErrors.confirmPassword?.message}
            {...regPassword("confirmPassword")}
          />

          <div className="flex justify-end border-t border-line pt-5">
            <Button
              type="submit"
              size="md"
              loading={updateProfile.isPending}
            >
              تغيير كلمة المرور
            </Button>
          </div>
        </form>
      </section>

      {profile && (
        <section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
          <h2 className="mb-4 text-base font-bold text-ink">معلومات الحساب</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted">الدور</dt>
              <dd className="mt-1 inline-flex items-center rounded-full bg-brand-subtle px-2.5 py-0.5 text-sm font-medium text-brand-strong">
                مشرف
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">تاريخ إنشاء الحساب</dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {new Intl.DateTimeFormat("ar", { dateStyle: "long" }).format(
                  new Date(profile.createdAt),
                )}
              </dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
}
