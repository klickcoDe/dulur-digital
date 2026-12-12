import { defineEventHandler } from "h3";
import { rateLimit } from "../utils/rateLimit";
import { getPool } from "../utils/db";
import { validateLead, clientIp } from "../utils/validation";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const data = validateLead(body);

  const ip = clientIp(event);
  await rateLimit(event, `rl:ip:${ip}`, 5, 60);
  await rateLimit(event, `rl:email:${data.email}`, 5, 3600);

  const pool = getPool();
  const result = await pool.query(
    `INSERT INTO leads (nama, email, perusahaan, paket, estimasi_harga, estimasi_minggu, skala, pesan, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'baru')
     RETURNING id, nama, email, created_at`,
    [data.nama, data.email, data.perusahaan, data.paket, data.estimasi_harga, data.estimasi_minggu, data.skala, data.pesan]
  );
  return { ok: true, lead: result.rows[0] };
});