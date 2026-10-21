import NextAuth from "next-auth";
import authConfig from "./auth.config";
import { connectToDatabase } from "@/lib/db/mongoose";
import User from "@/models/User";
import { signAccessToken, signRefreshToken } from "@/lib/auth/tokens";

/**
 * Full next-auth configuration — extends authConfig with Node.js-only
 * callbacks that interact with MongoDB.
 *
 * Exported members:
 *  - handlers  → used in the [...nextauth] route
 *  - auth      → use in Server Components / Route Handlers for session access
 *  - signIn    → programmatic sign-in (unused in current flow but exported
 *                for completeness)
 *  - signOut   → programmatic sign-out
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,

  callbacks: {
    ...authConfig.callbacks,

    /**
     * `jwt` — runs on every token creation / refresh.
     *
     * On first Google sign-in:
     *  1. Find or create the user document in MongoDB.
     *  2. Issue our custom access + refresh token pair.
     *  3. Persist the refresh token in user.refreshTokens.
     *  4. Attach id, role, accessToken, refreshToken to the JWT.
     *
     * On subsequent calls the tokens already live on `token` — pass through.
     */
    jwt: async ({ token, account, profile, trigger }) => {
      // Only act on a fresh Google sign-in.
      if (trigger === "signIn" && account?.provider === "google") {
        await connectToDatabase();

        const googleId = account.providerAccountId;
        const email = profile?.email;
        const name = profile?.name ?? "Google User";

        if (!email) return token; // safety guard

        // Find by googleId first, then fall back to email.
        let user = await User.findOne({
          $or: [{ googleId }, { email }],
        });

        if (!user) {
          // New user — create their account.
          user = await User.create({
            name,
            email,
            googleId,
            role: "user",
          });
        } else if (!user.googleId) {
          // Existing email/password account — link the Google ID.
          user.googleId = googleId;
          await user.save();
        }

        // Issue our custom token pair.
        const tokenPayload = {
          id: user._id.toString(),
          role: user.role,
          email: user.email,
        };

        const accessToken = signAccessToken(tokenPayload);
        const refreshToken = signRefreshToken(tokenPayload);

        // Persist refresh token.
        await User.findByIdAndUpdate(user._id, {
          $push: { refreshTokens: refreshToken },
        });

        // Attach to the next-auth JWT.
        token.id = user._id.toString();
        token.role = user.role;
        token.accessToken = accessToken;
        token.refreshToken = refreshToken;
      }

      return token;
    },

    /**
     * `session` — shapes the session object the client receives.
     * Inherits from authConfig but we restate it here to keep the
     * full auth.ts self-contained.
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
});
