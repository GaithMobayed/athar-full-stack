import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import User from "@/models/User";
import {
  verifyRefreshToken,
  signAccessToken,
  signRefreshToken,
} from "@/lib/auth/tokens";
import { getRefreshCookie, setRefreshCookie } from "@/lib/api/cookies";
import { unauthorized, serverError } from "@/lib/api/response";

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    // 1. Read refresh token from cookie
    const refreshToken = getRefreshCookie(req);

    if (!refreshToken) {
      return unauthorized("No refresh token found");
    }

    // 2. Verify refresh token
    let decoded;

    try {
      decoded = verifyRefreshToken(refreshToken);
    } catch {
      return unauthorized("Invalid or tampered refresh token");
    }

    // 3. Find user and verify active session
    const user = await User.findById(decoded.id).select("+refreshTokens");

    if (!user) {
      return unauthorized("User not found");
    }

    if (!user.refreshTokens.includes(refreshToken)) {
      await User.findByIdAndUpdate(user._id, {
        $set: { refreshTokens: [] },
      });

      return unauthorized("Refresh token revoked. Please sign in again.");
    }

    // 4. Generate new tokens
    const tokenPayload = {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
    };

    const newAccessToken = signAccessToken(tokenPayload);
    const newRefreshToken = signRefreshToken(tokenPayload);

    const rotationResult = await User.updateOne(
      {
        _id: user._id,
        refreshTokens: refreshToken,
      },
      [
        {
          $set: {
            refreshTokens: {
              $concatArrays: [
                {
                  $filter: {
                    input: { $ifNull: ["$refreshTokens", []] },
                    as: "token",
                    cond: { $ne: ["$$token", refreshToken] },
                  },
                },
                [newRefreshToken],
              ],
            },
          },
        },
      ],
      { updatePipeline: true },
    );

    if (rotationResult.matchedCount === 0) {
      return unauthorized("Refresh token already used or revoked.");
    }

    // 6. Return new access token and refresh cookie
    const response = NextResponse.json(
      {
        success: true,
        data: {
          accessToken: newAccessToken,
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

    return setRefreshCookie(response, newRefreshToken);
  } catch (error) {
    console.error("[POST /api/auth/refresh]", error);
    return serverError();
  }
}
