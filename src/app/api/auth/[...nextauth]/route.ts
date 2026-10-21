import { handlers } from "@/lib/auth/auth";

/**
 * next-auth v5 catch-all route handler.
 *
 * Handles all OAuth redirect and callback requests:
 *   GET  /api/auth/signin
 *   GET  /api/auth/signout
 *   GET  /api/auth/callback/google
 *   GET  /api/auth/session
 *   GET  /api/auth/csrf
 *   POST /api/auth/signin/:provider
 *   POST /api/auth/signout
 *
 * The `handlers` object is exported by NextAuth() and contains the
 * pre-built GET and POST handlers.
 */
export const { GET, POST } = handlers;
