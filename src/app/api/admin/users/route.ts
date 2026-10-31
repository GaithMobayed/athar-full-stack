import { createAdminSchema } from "@/lib/validations/auth";
import { withAuth, type AuthedRequest } from "@server/auth/withAuth";
import { createAdmin, listAdmins } from "@server/admin/service";
import {
  conflict,
  created,
  ok,
  serverError,
  validationError,
} from "@server/api/response";

export const GET = withAuth(async () => {
  try {
    return ok({ users: await listAdmins() });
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
