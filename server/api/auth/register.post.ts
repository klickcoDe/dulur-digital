import { defineEventHandler, createError, readBody } from "h3";
import { randomUUID } from "node:crypto";
import { rateLimit } from "../../utils/rateLimit";
import { getPool } from "../../utils/db";
import { validateRegister, clientIp } from "../../utils/validation";
import { hashPassword, signAccessToken, signRefreshToken, setAuthCookies } from "../../utils/auth";
import { enqueueVerificationEmail, isEmailConfigured } from "../../utils/mail";
import { logSecurityEvent } from "../../utils/audit";
import { withIdempotency } from "../../utils/idempotency";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { email, password, nama } = validateRegister(body);
  const normalizedEmail = email.toLowerCase();
  const ip = clientIp(event);

  await rateLimit(event, `rl:register:${ip}`, 5, 60);

  const idemKey = String(event.node.req.headers["idempotency-key"] ?? "").replace(/[^a-zA-Z0-9_-]/g, "");
  const { result, conflict } = await withIdempotency(
    idemKey,
    async () => {
      const { rows: existing } = await getPool().query(
        `SELECT id FROM users WHERE email = $1`,
        [normalizedEmail]
      );
      if (existing.length > 0) {
        await logSecurityEvent("register_attempt", normalizedEmail, null, ip, "email already registered");
        throw createError({ statusCode: 409, statusMessage: "Email sudah terdaftar" });
      }

      const passwordHash = await hashPassword(password);
      const verificationToken = randomUUID();
      const { rows } = await getPool().query(
        `INSERT INTO users (email, nama, password_hash, role, email_verified, email_verification_token) VALUES ($1, $2, $3, 'user', FALSE, $4) RETURNING id, email, nama, role`,
        [normalizedEmail, nama, passwordHash, verificationToken]
      );
      const user = rows[0];

      const access = await signAccessToken(String(user.id));
      const refresh = await signRefreshToken(String(user.id));
      setAuthCookies(event, access, refresh);

      await logSecurityEvent("register", normalizedEmail, Number(user.id), ip, "user registered");

      const verificationUrl = `/auth/verify-email?token=${verificationToken}`;
      if (isEmailConfigured()) {
        await enqueueVerificationEmail({ to: user.email, nama: user.nama, url: verificationUrl });
      }

      return {
        ok: true,
        user: { id: user.id, email: user.email, nama: user.nama, role: user.role, email_verified: false },
        email_sent: isEmailConfigured(),
        verification_url: isEmailConfigured() ? undefined : verificationUrl
      };
    }
  );

  if (conflict) {
    throw createError({ statusCode: 409, statusMessage: "Permintaan sedang diproses, coba lagi sebentar" });
  }
  return result;
});