import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db/mongoose";
import User from "@/models/User";
import { registerSchema } from "@/lib/validations/auth";
import { signAccessToken, signRefreshToken } from "@/lib/auth/tokens";
import { setRefreshCookie } from "@/lib/api/cookies";
import { conflict, serverError, validationError } from "@/lib/api/response";

/**
 * POST /api/auth/register
 *
 * Body: { name, email, password }
 *
 * Sets HTTP-only refreshToken cookie.
 * Returns: { accessToken, user: { id, name, email, role } }
 */
export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    const body = await req.json().catch(() => ({}));
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error);
    const { name, email, password } = parsed.data;

    const existing = await User.findOne({ email });
    if (existing) return conflict("An account with this email already exists");

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
    });

    const tokenPayload = {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
    };
    const accessToken = signAccessToken(tokenPayload);
    const refreshToken = signRefreshToken(tokenPayload);

    await User.findByIdAndUpdate(user._id, {
      $push: { refreshTokens: refreshToken },
    });

    const res = NextResponse.json(
      {
        success: true,
        data: {
          accessToken,
          user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      },
      { status: 201 },
    );

    return setRefreshCookie(res, refreshToken);
  } catch (error) {
    console.error("[POST /api/auth/register]", error);
    return serverError();
  }
}
