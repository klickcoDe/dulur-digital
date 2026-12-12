import { defineEventHandler, createError, readBody } from "h3";
import { getPool } from "../../utils/db";
import { getAuthUser, verifyPassword, hashPassword } from "../../utils/auth";
import { validateProfile, clientIp } from "../../utils/validation";
import { logSecurityEvent } from "../../utils/audit";

export default defineEventHandler(async (event) => {
  const user = await getAuthUser(event);
  if (!user) throw createError({ statusCode: 401, statusMessage: "Belum login" });

  const body = await readBody(event);
  const data = validateProfile(body);
  const ip = clientIp(event);
  const nama = data.nama ?? user.nama;

  const { rows: current } = await getPool().query(`SELECT password_hash FROM users WHERE id = $1`, [user.id]);
  if (data.password) {
    const ok = await verifyPassword(String(body.password_lama ?? ""), current[0]?.password_hash ?? "");
    if (!ok) throw createError({ statusCode: 400, statusMessage: "Password lama salah" });
    const hashed = await hashPassword(data.password);
    await getPool().query(
      `UPDATE users SET nama = $1, password_hash = $2 WHERE id = $3`,
      [nama, hashed, user.id]
    );
    await logSecurityEvent("password_change", user.email, Number(user.id), ip, "password updated");
  } else {
    await getPool().query(`UPDATE users SET nama = $1 WHERE id = $2`, [nama, user.id]);
  }

  const { rows } = await getPool().query(
    `SELECT id, email, nama, role, email_verified FROM users WHERE id = $1`,
    [user.id]
  );
  return { ok: true, user: rows[0] };
});