import { defineEventHandler, createError, getCookie } from "h3";
import { getPool } from "../../utils/db";
import { verifyToken, signAccessToken, signRefreshToken, setAuthCookies, revokeRefresh, isRefreshRevoked } from "../../utils/auth";
import { logSecurityEvent } from "../../utils/audit";

export default defineEventHandler(async (event) => {
  const token = getCookie(event, "refresh_token");
  if (!token) throw createError({ statusCode: 401, statusMessage: "Tidak ada refresh token" });

  let sub: string;
  let jti: string | undefined;
  try {
    const payload = await verifyToken(token, "refresh");
    sub = String(payload.sub);
    jti = payload.jti ? String(payload.jti) : undefined;
  } catch {
    throw createError({ statusCode: 401, statusMessage: "Refresh token tidak valid" });
  }

  // Cek revocation (rotasi token — sekali pakai)
  if (jti && await isRefreshRevoked(sub, jti)) {
    await logSecurityEvent("refresh_revoked", undefined, Number(sub), undefined, "reuse/revoked refresh");
    throw createError({ statusCode: 401, statusMessage: "Refresh token sudah tidak berlaku" });
  }
  if (jti) await revokeRefresh(sub, jti); // rotasi: matikan token lama

  const { rows } = await getPool().query(
    `SELECT id, email, nama, role FROM users WHERE id = $1`,
    [sub]
  );
  if (!rows[0]) throw createError({ statusCode: 401, statusMessage: "User tidak ditemukan" });

  setAuthCookies(event, await signAccessToken(sub), await signRefreshToken(sub));
  await logSecurityEvent("refresh_rotated", rows[0].email, Number(sub), undefined, "refresh token rotated");
  return { ok: true, user: rows[0] };
});