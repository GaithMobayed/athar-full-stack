import { isAxiosError } from "axios";

export function getErrorMessage(
  error: unknown,
  fallback = "حدث خطأ غير متوقع. حاول مرة أخرى.",
): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? fallback;
  }
  if (error instanceof Error) return error.message;
  return fallback;
}

export function getFormErrorMessage(error: unknown): string | null {
  if (!error) return null;
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "حدث خطأ، يرجى المحاولة مجدداً";
  }
  const axiosLike = error as { response?: { data?: { message?: string } } };
  return axiosLike?.response?.data?.message ?? "حدث خطأ، يرجى المحاولة مجدداً";
}
