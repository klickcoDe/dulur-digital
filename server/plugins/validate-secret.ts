export default function validateSecret() {
  const isProd = process.env.NODE_ENV === "production";
  const secret = process.env.JWT_SECRET;

  if (isProd && (!secret || secret === "change-me-in-production" || secret === "dulur-digital-dev-secret-change-me")) {
    console.error("[security] JWT_SECRET tidak di-set atau masih default di environment produksi. Aplikasi berhenti untuk menghindari keamanan lemah.");
    process.exit(1);
  }
}