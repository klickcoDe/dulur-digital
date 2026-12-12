import { defineEventHandler, createError, readBody } from "h3";
import { getPool } from "../../utils/db";
import { logSecurityEvent } from "../../utils/audit";

export default defineEventHandler(async (event) => {
  const { token } = await readBody(event);
  if (!token) {
    throw createError({ statusCode: 400, statusMessage: "Token verifikasi wajib diisi" });
  }

  const { rows } = await getPool().query(
    `UPDATE users SET email_verified = TRUE, email_verification_token = NULL
     WHERE email_verification_token = $1 AND email_verified = FALSE
     RETURNING id, email, nama`,
    [String(token)]
  );
  if (rows.length === 0) {
    throw createError({ statusCode: 400, statusMessage: "Token tidak valid atau sudah digunakan" });
  }

  const u = rows[0];
  await logSecurityEvent("verify_email", u.email, Number(u.id), undefined, "email verified");

  return { ok: true, user: u };
});