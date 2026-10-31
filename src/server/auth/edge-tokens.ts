
import type { TokenPayload } from "./tokens";


function base64UrlDecode(str: string): Uint8Array {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "=",
  );
  const binary = atob(padded);
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
}


export interface EdgeDecodedToken extends TokenPayload {
  iat?: number;
  exp?: number;
}

export async function verifyTokenEdge(
  token: string,
  secret: string,
): Promise<EdgeDecodedToken> {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Invalid JWT format");

  const [headerB64, payloadB64, signatureB64] = parts;

  const key = await importHmacKey(secret);
  const encoder = new TextEncoder();
  const data = encoder.encode(`${headerB64}.${payloadB64}`);
  const signature = base64UrlDecode(signatureB64);

  const isValid = await crypto.subtle.verify(
    "HMAC",
    key,
    signature.buffer as ArrayBuffer,
    data,
  );
  if (!isValid) throw new Error("Invalid JWT signature");

  // Decode payload.
  const payloadJson = new TextDecoder().decode(base64UrlDecode(payloadB64));
  const payload = JSON.parse(payloadJson) as EdgeDecodedToken;

  // Check expiry (access tokens have exp; refresh tokens do not).
  if (payload.exp && Date.now() / 1000 > payload.exp) {
    const err = new Error("JWT expired") as Error & { name: string };
    err.name = "TokenExpiredError";
    throw err;
  }

  return payload;
}

/**
 * Extracts the Bearer token from an Authorization header value.
 * Returns null if the header is missing or malformed.
 */
export function extractBearerTokenEdge(
  authHeader: string | null,
): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  return token.length > 0 ? token : null;
}
