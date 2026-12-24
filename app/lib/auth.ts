/**
 * Password gate for the internal dashboard.
 *
 * The session cookie is an expiry plus an HMAC of that expiry, keyed by the
 * dashboard password. Nothing is stored server-side, and changing the password
 * invalidates every outstanding session for free.
 */

export const SESSION_COOKIE = "zeca_session";
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

const encoder = new TextEncoder();

async function hmac(key: string, message: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    encoder.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    cryptoKey,
    encoder.encode(message),
  );
  return [...new Uint8Array(signature)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Compares two strings without leaking their contents through timing.
 *
 * Both sides are hashed under a key that is random per call, so the comparison
 * runs over values an attacker cannot predict or control.
 */
export async function safeEqual(a: string, b: string): Promise<boolean> {
  const nonce = crypto.randomUUID();
  const [left, right] = await Promise.all([hmac(nonce, a), hmac(nonce, b)]);
  return left === right;
}

export async function createSessionToken(password: string): Promise<string> {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  return `${expiresAt}.${await hmac(password, `v1.${expiresAt}`)}`;
}

export async function verifySessionToken(
  password: string,
  token: string | undefined,
): Promise<boolean> {
  if (!token) return false;

  const separator = token.indexOf(".");
  if (separator === -1) return false;

  const expiresAt = token.slice(0, separator);
  const signature = token.slice(separator + 1);

  const expiry = Number(expiresAt);
  if (!Number.isFinite(expiry) || expiry <= Date.now()) return false;

  return safeEqual(signature, await hmac(password, `v1.${expiresAt}`));
}
