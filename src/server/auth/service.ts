import bcrypt from "bcryptjs";
import type {
  RegisterInput,
  UserSigninInput,
} from "@/lib/validations/auth";
import { connectToDatabase } from "../db/mongoose";
import User, { type UserRole } from "../models/User";
import {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  type TokenPayload,
} from "./tokens";

type AuthErrorStatus = 401 | 403 | 409;

export class AuthServiceError extends Error {
  constructor(
    message: string,
    readonly status: AuthErrorStatus,
  ) {
    super(message);
    this.name = "AuthServiceError";
  }
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: AuthenticatedUser;
}

function toAuthenticatedUser(user: {
  _id: { toString(): string };
  name: string;
  email: string;
  role: UserRole;
}): AuthenticatedUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

async function issueSession(
  user: Parameters<typeof toAuthenticatedUser>[0],
): Promise<AuthSession> {
  const tokenPayload: TokenPayload = {
    id: user._id.toString(),
    role: user.role,
    email: user.email,
  };
  const accessToken = signAccessToken(tokenPayload);
  const refreshToken = signRefreshToken(tokenPayload);

  await User.findByIdAndUpdate(user._id, {
    $push: { refreshTokens: refreshToken },
  });

  return {
    accessToken,
    refreshToken,
    user: toAuthenticatedUser(user),
  };
}

export async function registerUser(
  input: RegisterInput,
): Promise<AuthSession> {
  await connectToDatabase();

  const existing = await User.findOne({ email: input.email });
  if (existing) {
    throw new AuthServiceError(
      "An account with this email already exists",
      409,
    );
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);
  const user = await User.create({
    ...input,
    password: hashedPassword,
    role: "user",
  });

  return issueSession(user);
}

export async function signInWithPassword(
  input: UserSigninInput,
  adminOnly = false,
): Promise<AuthSession> {
  await connectToDatabase();

  const user = await User.findOne({ email: input.email }).select("+password");
  if (!user?.password) {
    throw new AuthServiceError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(input.password, user.password);
  if (!isMatch) {
    throw new AuthServiceError("Invalid email or password", 401);
  }

  if (adminOnly && user.role !== "admin") {
    throw new AuthServiceError(
      "Access denied. Admin credentials required.",
      403,
    );
  }

  return issueSession(user);
}

export async function refreshSession(
  refreshToken: string,
): Promise<AuthSession> {
  await connectToDatabase();

  let decoded: ReturnType<typeof verifyRefreshToken>;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw new AuthServiceError("Invalid or tampered refresh token", 401);
  }

  const user = await User.findById(decoded.id).select("+refreshTokens");
  if (!user) {
    throw new AuthServiceError("User not found", 401);
  }

  if (!user.refreshTokens.includes(refreshToken)) {
    await User.findByIdAndUpdate(user._id, {
      $set: { refreshTokens: [] },
    });
    throw new AuthServiceError(
      "Refresh token revoked. Please sign in again.",
      401,
    );
  }

  const tokenPayload: TokenPayload = {
    id: user._id.toString(),
    role: user.role,
    email: user.email,
  };
  const accessToken = signAccessToken(tokenPayload);
  const nextRefreshToken = signRefreshToken(tokenPayload);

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
              [nextRefreshToken],
            ],
          },
        },
      },
    ],
    { updatePipeline: true },
  );

  if (rotationResult.matchedCount === 0) {
    throw new AuthServiceError("Refresh token already used or revoked.", 401);
  }

  return {
    accessToken,
    refreshToken: nextRefreshToken,
    user: toAuthenticatedUser(user),
  };
}

export async function revokeSession(
  userId: string,
  refreshToken: string | null,
  allDevices: boolean,
): Promise<void> {
  await connectToDatabase();

  if (allDevices || !refreshToken) {
    await User.findByIdAndUpdate(userId, { $set: { refreshTokens: [] } });
    return;
  }

  await User.findByIdAndUpdate(userId, {
    $pull: { refreshTokens: refreshToken },
  });
}

export function verifySessionAccessToken(token: string) {
  return verifyAccessToken(token);
}
