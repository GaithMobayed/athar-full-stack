export interface PaginationParams {
  page: number;
  limit: number;
  search: string;
}

export function parsePaginationParams(
  searchParams: URLSearchParams,
  defaultLimit: number,
): PaginationParams | string {
  const rawPage = searchParams.get("page");
  const rawLimit = searchParams.get("limit");
  const page = rawPage === null ? 1 : Number(rawPage);
  const limit = rawLimit === null ? defaultLimit : Number(rawLimit);
  const search = searchParams.get("search")?.trim() ?? "";

  if (!Number.isSafeInteger(page) || page < 1) {
    return "رقم الصفحة غير صالح.";
  }
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 50) {
    return "عدد العناصر في الصفحة يجب أن يكون بين 1 و50.";
  }
  if (search.length > 120) {
    return "عبارة البحث طويلة جداً.";
  }

  return { page, limit, search };
}
