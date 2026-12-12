import { defineEventHandler, createError, readBody } from "h3";
import { rateLimit } from "../../utils/rateLimit";
import { getPool } from "../../utils/db";
import { validateLogin, clientIp } from "../../utils/validation";
import { verifyPassword, signAccessToken, signRefreshToken, setAuthCookies } from "../../utils/auth";
import { logSecurityEvent } from "../../utils/audit";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { email, password } = validateLogin(body);
  const normalizedEmail = email.toLowerCase();
  const ip = clientIp(event);

  await rateLimit(event, `rl:login:${ip}`, 10, 60);
  await rateLimit(event, `rl:login:email:${normalizedEmail}`, 10, 900);

  const { rows } = await getPool().query(
    `SELECT id, email, nama, role, password_hash, email_verified FROM users WHERE email = $1`,
    [normalizedEmail]
  );
  const user = rows[0];

  // Selalu jalankan bcrypt compare untuk menghindari timing-based user enumeration.
  const ok = user
    ? await verifyPassword(password, user.password_hash)
    : await verifyPassword(password, "$2b$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinvalid");

  if (!user || !ok) {
    await logSecurityEvent("login_failed", normalizedEmail, user?.id ?? null, ip, "invalid credentials");
    throw createError({ statusCode: 401, statusMessage: "Email atau password salah" });
  }

  if (!user.email_verified) {
    await logSecurityEvent("login_unverified", normalizedEmail, Number(user.id), ip, "email not verified");
    throw createError({ statusCode: 403, statusMessage: "Email belum terverifikasi" });
  }

  await logSecurityEvent("login_success", normalizedEmail, Number(user.id), ip, "login ok");

  const sub = String(user.id);
  setAuthCookies(event, await signAccessToken(sub), await signRefreshToken(sub));
  return { ok: true, user: { id: user.id, email: user.email, nama: user.nama, role: user.role } };
});