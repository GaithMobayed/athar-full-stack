import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db/mongoose";
import User from "@/models/User";
import { createAdminSchema } from "@/lib/validations/auth";
import { withAuth, AuthedRequest } from "@/lib/middleware/withAuth";
import {
  ok,
  created,
  conflict,
  serverError,
  validationError,
} from "@/lib/api/response";

/**
 * GET /api/admin/users
 * Returns a list of all admin accounts (excludes password + refreshTokens).
 */
export const GET = withAuth(async () => {
  try {
    await connectToDatabase();

    const admins = await User.find({ role: "admin" })
      .select("-password -refreshTokens")
      .lean();

    return ok({
      users: admins.map((a) => ({
        id: (a._id as { toString(): string }).toString(),
        name: a.name,
        email: a.email,
        role: a.role,
        createdAt: a.createdAt,
      })),
    });
  } catch (error) {
    console.error("[GET /api/admin/users]", error);
    return serverError();
  }
}, "admin");

/**
 * POST /api/admin/users
 * Creates a new admin account.
 * Body: { name, email, password }
 */
export const POST = withAuth(async (req: AuthedRequest) => {
  try {
    await connectToDatabase();

    const body = await req.json().catch(() => ({}));
    const parsed = createAdminSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error);
    const { name, email, password } = parsed.data;

    const existing = await User.findOne({ email });
    if (existing) return conflict("An account with this email already exists");

    const hashedPassword = await bcrypt.hash(password, 12);
    const newAdmin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    return created({
      user: {
        id: newAdmin._id.toString(),
        name: newAdmin.name,
        email: newAdmin.email,
        role: newAdmin.role,
        createdAt: newAdmin.createdAt,
      },
    });
  } catch (error) {
    console.error("[POST /api/admin/users]", error);
    return serverError();
  }
}, "admin");
