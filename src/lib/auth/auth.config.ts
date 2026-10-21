import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

/**
 * next-auth v5 configuration.
 *
 * This file contains ONLY the provider + callback config that is safe to
 * import in Edge runtime contexts (middleware).  Any Node.js-only logic
 * (Mongoose, bcrypt, etc.) lives in auth.ts which extends this config.
 *
 * We use next-auth solely for the Google OAuth flow.  On a successful
 * Google sign-in the `jwt` callback calls our own token helpers and
 * attaches the custom accessToken / refreshToken to the next-auth session
 * so the frontend can access them via `useSession` / `getServerSession`.
 */
const authConfig: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  /**
   * Use JWT strategy so the session is stored in a signed cookie rather
   * than a server-side session store — keeps things stateless on the
   * next-auth side.
   */
  session: { strategy: "jwt" },

  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },

  callbacks: {
    /**
     * `signIn` — called after the provider authenticates the user.
     * Returning true allows the sign-in to proceed.
     * Node.js-only DB work (find-or-create user, token persistence) happens
     * inside the `jwt` callback in auth.ts where we have full Node access.
     */
    signIn: () => true,

    /**
     * `jwt` — called whenever a JWT is created or updated.
     * On first sign-in (`trigger === "signIn"`) we attach our custom tokens.
     * On subsequent calls the tokens are already on the token object.
     *
     * NOTE: The heavy lifting (DB operations) is done in the extended
     * auth.ts file that overrides this callback.
     */
    jwt: ({ token }) => token,

    /**
     * `session` — shapes the session object returned to the client.
     * Forwards our custom tokens and the user's DB id / role.
     */
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.id as string,
        role: token.role as string,
      },
      accessToken: token.accessToken as string | undefined,
      refreshToken: token.refreshToken as string | undefined,
    }),
  },
};

export default authConfig;
