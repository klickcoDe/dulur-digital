import { createError } from "h3";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function fail(message: string): never {
  throw createError({ statusCode: 400, statusMessage: message });
}

function str(v: unknown, field: string, min: number, max: number): string {
  if (typeof v !== "string") fail(`${field} harus berupa teks`);
  const s = (v as string).trim();
  if (s.length < min || s.length > max) fail(`${field} harus ${min}-${max} karakter`);
  return s;
}

export function validateRegister(input: any) {
  if (!input || typeof input !== "object") fail("Payload tidak valid");
  const nama = str(input.nama, "Nama", 2, 100);
  const email = str(input.email, "Email", 5, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) fail("Format email tidak valid");
  const password = str(input.password, "Password", 8, 128);
  return { nama, email, password };
}

export function validateLogin(input: any) {
  if (!input || typeof input !== "object") fail("Payload tidak valid");
  const email = str(input.email, "Email", 5, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) fail("Format email tidak valid");
  const password = str(input.password, "Password", 8, 128);
  return { email, password };
}

export function validateProfile(input: any) {
  if (!input || typeof input !== "object") fail("Payload tidak valid");
  const out: { nama?: string; password?: string } = {};
  if (input.nama !== undefined) out.nama = str(input.nama, "Nama", 2, 100);
  if (input.password_baru !== undefined && input.password_baru !== "") {
    out.password = str(input.password_baru, "Password", 8, 128);
  }
  if (Object.keys(out).length === 0) fail("Tidak ada data yang diubah");
  return out;
}

export function validateLead(input: any) {
  if (!input || typeof input !== "object") fail("Payload tidak valid");
  const nama = str(input.nama, "Nama", 2, 100);
  const email = str(input.email, "Email", 5, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) fail("Format email tidak valid");
  return {
    nama,
    email,
    perusahaan: input.perusahaan ? str(input.perusahaan, "Perusahaan", 1, 150) : "",
    paket: str(input.paket, "Paket", 1, 100),
    estimasi_harga: Math.max(0, Math.min(1e12, Number(input.estimasi_harga) || 0)),
    estimasi_minggu: Math.max(0, Math.min(104, Number(input.estimasi_minggu) || 0)),
    skala: input.skala ? str(input.skala, "Skala", 1, 100) : "SaaS & Web App",
    pesan: input.pesan ? str(input.pesan, "Pesan", 1, 2000) : ""
  };
}

export function clientIp(event: any): string {
  // nginx gateway men-set X-Real-IP, X-Forwarded-For bisa dipalsukan klien.
  // Gunakan X-Real-IP bila ada (dari proxy tepercaya), bukan XFF.
  return (
    String(event.node.req.headers["x-real-ip"] ?? "").trim() ||
    event.node.req?.socket?.remoteAddress ||
    "unknown"
  );
}
