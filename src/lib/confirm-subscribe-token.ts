import { createHmac, timingSafeEqual } from "crypto";
import { normalizeEmail } from "@/lib/subscribers";

/** Confirmation links expire after 48 hours. */
const CONFIRM_TTL_MS = 48 * 60 * 60 * 1000;

function getSecret(): string {
  return (
    process.env.SUBSCRIBE_CONFIRM_SECRET ||
    process.env.UNSUBSCRIBE_SECRET ||
    process.env.RESEND_API_KEY ||
    "hedge-subscribe-confirm-dev-secret"
  );
}

function toBase64Url(value: string): string {
  return Buffer.from(value, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function fromBase64Url(value: string): string {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const pad =
    padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
  return Buffer.from(padded + pad, "base64").toString("utf8");
}

function sign(email: string, expiresAtMs: string): string {
  return createHmac("sha256", getSecret())
    .update(`${normalizeEmail(email)}.${expiresAtMs}`)
    .digest("base64url");
}

/** Opaque token for email confirmation links (email + expiry + HMAC). */
export function createConfirmSubscribeToken(email: string): string {
  const normalized = normalizeEmail(email);
  const expiresAtMs = String(Date.now() + CONFIRM_TTL_MS);
  return `${toBase64Url(normalized)}.${toBase64Url(expiresAtMs)}.${sign(normalized, expiresAtMs)}`;
}

export function verifyConfirmSubscribeToken(token: string): string | null {
  const [encodedEmail, encodedExp, signature] = token.split(".");
  if (!encodedEmail || !encodedExp || !signature) return null;

  try {
    const email = normalizeEmail(fromBase64Url(encodedEmail));
    const expiresAtMs = fromBase64Url(encodedExp);
    const expiresAt = Number(expiresAtMs);
    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return null;

    const expected = sign(email, expiresAtMs);
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    return email;
  } catch {
    return null;
  }
}
