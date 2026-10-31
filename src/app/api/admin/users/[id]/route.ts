import { isValidObjectId } from "mongoose";
import { withAuth, type AuthedRequest } from "@server/auth/withAuth";
import { deleteAdmin } from "@server/admin/service";
import {
  badRequest,
  conflict,
  forbidden,
  notFound,
  ok,
  serverError,
} from "@server/api/response";

export const DELETE = withAuth(
  async (req: AuthedRequest, { params }) => {
    try {
      const { id } = await params;
      if (!isValidObjectId(id)) return badRequest("Invalid admin ID");

      const result = await deleteAdmin(id, req.user.id);
      if (result.kind === "not-found") return notFound("Admin not found");
      if (result.kind === "self-delete") {
        return forbidden("You cannot delete your own admin account");
      }
      if (result.kind === "last-admin") {
        return conflict("The last admin account cannot be deleted");
      }

      return ok({ id });
    } catch (error) {
      console.error("[DELETE /api/admin/users/:id]", error);
      return serverError();
    }
  },
  "admin",
);
