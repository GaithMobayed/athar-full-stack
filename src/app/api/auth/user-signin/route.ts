import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db/mongoose";
import User from "@/models/User";
import { userSigninSchema } from "@/lib/validations/auth";
import { signAccessToken, signRefreshToken } from "@/lib/auth/tokens";
import { setRefreshCookie } from "@/lib/api/cookies";
import { unauthorized, serverError, validationError } from "@/lib/api/response";

/**
 * POST /api/auth/user-signin
 *
 * Body: { email, password }
 *
 * Sets HTTP-only refreshToken cookie.
 * Returns: { accessToken, user: { id, name, email, role } }
 */
export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    const body = await req.json().catch(() => ({}));
    const parsed = userSigninSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error);
    const { email, password } = parsed.data;

    const user = await User.findOne({ email }).select("+password");
    if (!user) return unauthorized("Invalid email or password");

    if (!user.password) {
      return unauthorized(
        "This account uses Google sign-in. Please continue with Google.",
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return unauthorized("Invalid email or password");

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
      { status: 200 },
    );

    return setRefreshCookie(res, refreshToken);
  } catch (error) {
    console.error("[POST /api/auth/user-signin]", error);
    return serverError();
  }
}
