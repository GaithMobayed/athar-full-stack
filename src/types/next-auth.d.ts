import type { DefaultSession, DefaultJWT } from "next-auth";

/**
 * Type augmentation for next-auth v5.
 * Adds our custom fields (id, role, accessToken, refreshToken) to the
 * Session and JWT objects so they are type-safe throughout the codebase.
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    /** Our custom JWT access token (30 min) */
    accessToken?: string;
    /** Our custom refresh token (sliding window, DB-tracked) */
    refreshToken?: string;
    user: {
      id: string;
      role: "user" | "admin";
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id?: string;
    role?: string;
    accessToken?: string;
    refreshToken?: string;
  }
}
