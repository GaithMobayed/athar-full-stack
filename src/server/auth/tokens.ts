import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";


const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET as string;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET as string;

if (!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
  throw new Error(
    "ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET must be defined in .env.local"
  );
}


export interface TokenPayload {
  id: string;
  role: "user" | "admin";
  email: string;
}

export interface DecodedToken extends TokenPayload, JwtPayload {}


export function signAccessToken(payload: TokenPayload): string {
  const options: SignOptions = { expiresIn: "30m" };
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, options);
}

export function verifyAccessToken(token: string): DecodedToken {
  return jwt.verify(token, ACCESS_TOKEN_SECRET) as DecodedToken;
}


export function signRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, REFRESH_TOKEN_SECRET);
}

export function verifyRefreshToken(token: string): DecodedToken {
  return jwt.verify(token, REFRESH_TOKEN_SECRET) as DecodedToken;
}


export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  return token.length > 0 ? token : null;
}
