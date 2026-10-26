import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";

// ─── Environment ──────────────────────────────────────────────────────────────

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET as string;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET as string;

if (!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
  throw new Error(
    "ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET must be defined in .env.local"
  );
}

// ─── Payload shape ────────────────────────────────────────────────────────────

export interface TokenPayload {
  id: string;
  role: "user" | "admin";
  email: string;
}

export interface DecodedToken extends TokenPayload, JwtPayload {}

// ─── Access token (30 min) ────────────────────────────────────────────────────

/**
 * Signs a short-lived access token (30 minutes).
 * The payload is embedded in the token — no DB lookup needed to verify.
 */
export function signAccessToken(payload: TokenPayload): string {
  const options: SignOptions = { expiresIn: "30m" };
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, options);
}

/**
 * Verifies an access token and returns the decoded payload.
 * Throws `JsonWebTokenError` or `TokenExpiredError` on failure.
 */
export function verifyAccessToken(token: string): DecodedToken {
  return jwt.verify(token, ACCESS_TOKEN_SECRET) as DecodedToken;
}

// ─── Refresh token (no fixed expiry) ─────────────────────────────────────────

/**
 * Signs a refresh token with NO expiry claim.
 * Validity is determined solely by its presence in the user's
 * `refreshTokens` array in MongoDB — rotation removes it from the DB,
 * which is the only way it becomes invalid.
 */
export function signRefreshToken(payload: TokenPayload): string {
  // No expiresIn — the DB is the single source of truth for validity.
  return jwt.sign(payload, REFRESH_TOKEN_SECRET);
}

/**
 * Verifies a refresh token signature and returns the decoded payload.
 * Throws `JsonWebTokenError` on failure.
 * NOTE: A valid signature does NOT mean the token is active — always
 * confirm it exists in `user.refreshTokens` after calling this.
 */
export function verifyRefreshToken(token: string): DecodedToken {
  return jwt.verify(token, REFRESH_TOKEN_SECRET) as DecodedToken;
}

// ─── Helper ───────────────────────────────────────────────────────────────────

/**
 * Extracts the Bearer token from an Authorization header value.
 * Returns null if the header is missing or malformed.
 *
 * @example
 * extractBearerToken("Bearer eyJhb...") // "eyJhb..."
 */
export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  return token.length > 0 ? token : null;
}
