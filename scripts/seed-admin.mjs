import pg from "pg";
import bcrypt from "bcryptjs";

const { Pool } = pg;
const [email, password, name] = process.argv.slice(2);
if (!email || !password) {
  console.error("Usage: node scripts/seed-admin.cjs <email> <password> [nama]");
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL ?? "postgres://dulur@/dulur?host=/tmp/opencode&port=5432"
});

const hash = bcrypt.hashSync(password, 12);
const { rows } = await pool.query(
  `INSERT INTO users (email, nama, password_hash) VALUES ($1, $2, $3)
   ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
   RETURNING id, email, role`,
  [email, name ?? "Admin", hash]
);
console.log("seeded:", rows[0]);
await pool.end();
