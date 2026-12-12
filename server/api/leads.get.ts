import { defineEventHandler, createError } from "h3";
import { getAuthUser } from "../utils/auth";
import { getPool } from "../utils/db";

export default defineEventHandler(async (event) => {
  const user = await getAuthUser(event);
  if (!user || user.role !== "admin") {
    throw createError({ statusCode: 401, statusMessage: "Login admin wajib" });
  }
  const { rows } = await getPool().query(
    `SELECT id, nama, email, perusahaan, paket, estimasi_harga, estimasi_minggu, skala, status, created_at FROM leads ORDER BY created_at DESC LIMIT 50`
  );
  return rows;
});