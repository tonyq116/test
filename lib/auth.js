import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env: ${name}`);
  }
  return value;
}

function hmac(data) {
  const secret = process.env.ADMIN_SESSION_SECRET || "raman-local-admin-session-secret";
  return crypto.createHmac("sha256", secret).update(data).digest("hex");
}

function timingSafeEqualString(a, b) {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

function verifyPassword(candidate) {
  const hashEnv = process.env.ADMIN_PASSWORD_HASH;
  if (hashEnv) {
    const [salt, expectedHash] = hashEnv.split(":");
    if (!salt || !expectedHash) return false;
    const derived = crypto
      .pbkdf2Sync(candidate, salt, 120000, 32, "sha256")
      .toString("hex");
    return timingSafeEqualString(derived, expectedHash);
  }

  const plain = process.env.ADMIN_PASSWORD || "raman@9247";
  if (!plain) return false;
  return timingSafeEqualString(candidate, plain);
}

export function verifyAdminCredentials(username, password) {
  const expectedUser = process.env.ADMIN_USERNAME || "raman";
  return username === expectedUser && verifyPassword(password);
}

export function createSessionValue(username) {
  const payload = {
    username,
    issuedAt: Date.now()
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = hmac(encoded);
  return `${encoded}.${signature}`;
}

export function parseAndValidateSession(value) {
  if (!value || !value.includes(".")) return null;
  const [encoded, sig] = value.split(".");
  if (!encoded || !sig) return null;
  const expectedSig = hmac(encoded);
  if (!timingSafeEqualString(sig, expectedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!payload?.username || !payload?.issuedAt) return null;
    if (Date.now() - Number(payload.issuedAt) > SESSION_TTL_MS) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getAdminSession() {
  const cookieStore = cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;
  return parseAndValidateSession(value);
}

export function isAdminAuthenticated() {
  return Boolean(getAdminSession());
}

export function getSessionCookieOptions() {
  return {
    name: COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  };
}

export function buildPasswordHash(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 120000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}
