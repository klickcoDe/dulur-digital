import { SignJWT, jwtVerify } from "jose";
import { getCookie, setCookie } from "h3";
import { getPool } from "./db";
import { getRedis } from "./redis";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";

const isProd = process.env.NODE_ENV === "production";
const rawSecret = process.env.JWT_SECRET;
if (isProd && !rawSecret) {
  throw new Error("JWT_SECRET wajib di-set di produksi");
}
const SECRET = new TextEncoder().encode(rawSecret ?? "dev-only-insecure-secret");
const ACCESS_TTL = 900;
const REFRESH_TTL = 60 * 60 * 24 * 7;

export async function signAccessToken(sub: string) {
  return new SignJWT({ typ: "access" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(sub)
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(SECRET);
}

export async function signRefreshToken(sub: string) {
  const jti = randomUUID();
  const token = await new SignJWT({ typ: "refresh" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(sub)
    .setJti(jti)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET);
  // simpan jti di Redis untuk rotasi/revocation
  try {
    await getRedis().set(`refresh:${sub}:${jti}`, "1", "EX", REFRESH_TTL);
  } catch { /* redis down → tetap jalan, revocation tidak tersedia */ }
  return token;
}

export async function verifyToken(token: string, expected: "access" | "refresh") {
  const { payload } = await jwtVerify(token, SECRET);
  if (payload.typ !== expected) throw new Error("wrong token type");
  return payload;
}

export async function revokeRefresh(sub: string, jti?: string) {
  try {
    const redis = getRedis();
    if (jti) await redis.del(`refresh:${sub}:${jti}`);
    else {
      const keys = await redis.keys(`refresh:${sub}:*`);
      if (keys.length) await redis.del(...keys);
    }
  } catch { /* ignore */ }
}

export async function isRefreshRevoked(sub: string, jti: string): Promise<boolean> {
  try {
    return !(await getRedis().get(`refresh:${sub}:${jti}`));
  } catch {
    return false; // redis down → anggap valid (fail-open untuk ketersediaan)
  }
}

export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}

export function setAuthCookies(event: any, access: string, refresh: string) {
  const secure = isProd;
  setCookie(event, "access_token", access, {
    httpOnly: true,
    sameSite: "strict",
    secure,
    path: "/",
    maxAge: ACCESS_TTL
  });
  setCookie(event, "refresh_token", refresh, {
    httpOnly: true,
    sameSite: "strict",
    secure,
    path: "/api/auth",
    maxAge: REFRESH_TTL
  });
}

export function clearAuthCookies(event: any) {
  setCookie(event, "access_token", "", { httpOnly: true, path: "/", maxAge: 0 });
  setCookie(event, "refresh_token", "", { httpOnly: true, path: "/api/auth", maxAge: 0 });
}

export async function getAuthUser(event: any) {
  const token = getCookie(event, "access_token");
  if (!token) return null;
  let sub: string;
  try {
    sub = String((await verifyToken(token, "access")).sub);
  } catch {
    return null;
  }
  const { rows } = await getPool().query(
    `SELECT id, email, nama, role, email_verified FROM users WHERE id = $1`,
    [sub]
  );
  return rows[0] ?? null;
}