import { createAdminSchema } from "@/lib/validations/auth";
import { withAuth, type AuthedRequest } from "@server/auth/withAuth";
import { parsePaginationParams } from "@server/api/pagination";
import { createAdmin, listAdmins } from "@server/admin/service";
import {
  badRequest,
  conflict,
  created,
  ok,
  serverError,
  validationError,
} from "@server/api/response";

export const GET = withAuth(async (request) => {
  const pagination = parsePaginationParams(request.nextUrl.searchParams, 10);
  if (typeof pagination === "string") return badRequest(pagination);

  try {
    const result = await listAdmins(pagination);
    return ok({ users: result.items, pagination: result.pagination });
  } catch (error) {
    console.error("[GET /api/admin/users]", error);
    return serverError();
  }
}, "admin");

export const POST = withAuth(async (req: AuthedRequest) => {
  try {
    const body = await req.json().catch(() => ({}));
    const parsed = createAdminSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error);

    const user = await createAdmin(parsed.data);
    if (!user) return conflict("An account with this email already exists");
    return created({ user });
  } catch (error) {
    console.error("[POST /api/admin/users]", error);
    return serverError();
  }
}, "admin");
