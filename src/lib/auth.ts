import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "hh_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

// Sliding-window in-memory rate limiter for admin login & public enquiry endpoints
const rateLimitBuckets = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const existing = rateLimitBuckets.get(key) ?? [];
  const valid = existing.filter((ts) => now - ts < windowMs);
  if (valid.length >= maxRequests) {
    const oldest = valid[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateLimitBuckets.set(key, valid);
    return { allowed: false, retryAfterSeconds };
  }
  valid.push(now);
  rateLimitBuckets.set(key, valid);
  return { allowed: true, retryAfterSeconds: 0 };
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "helping-hands-dev-session-secret-replace-in-production-env"
  );
}

function getConfiguredCredentials(): { username: string; passwordHash: string; salt: string } {
  const username = process.env.ADMIN_USERNAME || "admin";
  const plainPassword = process.env.ADMIN_PASSWORD || "HelpingHands@2026";
  // Derive deterministic scrypt hash from configured password + fixed salt for constant-time comparison
  const salt = "hh_admin_v1_salt";
  const hash = crypto.scryptSync(plainPassword, salt, 32).toString("hex");
  return { username, passwordHash: hash, salt };
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const configured = getConfiguredCredentials();
  const userBuf = Buffer.from(username);
  const expectedUserBuf = Buffer.from(configured.username);
  const userMatch =
    userBuf.length === expectedUserBuf.length && crypto.timingSafeEqual(userBuf, expectedUserBuf);

  const candidateHash = crypto.scryptSync(password, configured.salt, 32).toString("hex");
  const passBuf = Buffer.from(candidateHash, "hex");
  const expectedPassBuf = Buffer.from(configured.passwordHash, "hex");
  const passMatch =
    passBuf.length === expectedPassBuf.length && crypto.timingSafeEqual(passBuf, expectedPassBuf);

  return userMatch && passMatch;
}

export function createAdminSessionToken(username: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ sub: username, role: "founder_admin", exp })).toString(
    "base64url"
  );
  const sig = crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): {
  valid: boolean;
  username?: string;
} {
  if (!token || !token.includes(".")) return { valid: false };
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return { valid: false };

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as {
      sub?: string;
      exp?: number;
    };
    if (!parsed.sub || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }
    return { valid: true, username: parsed.sub };
  } catch {
    return { valid: false };
  }
}

export async function getAdminSession(): Promise<{ authenticated: boolean; username?: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const verified = verifyAdminSessionToken(token);
  return { authenticated: verified.valid, username: verified.username };
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
export const ADMIN_SESSION_TTL = SESSION_TTL_SECONDS;
