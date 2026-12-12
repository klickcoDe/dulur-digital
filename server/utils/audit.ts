import { getPool } from "./db";
import { getRedis } from "./redis";

export async function logSecurityEvent(
  event: string,
  email?: string | null,
  userId?: number | null,
  ip?: string,
  detail?: string
) {
  // Try DB first; if DB unavailable → console logger fallback (seperti PRD fallback)
  try {
    const pool = getPool();
    await pool.query(
      `INSERT INTO security_events (event, email, user_id, ip, detail) VALUES ($1, $2, $3, $4, $5)`,
      [event, email ?? null, userId ?? null, ip ?? null, detail ?? null]
    );
    return;
  } catch {
    // fallback console; tidak memperlambat request
  }
  const agent = (await getRedis().get("user-agent")) ?? "unknown";
  console.log("[security-audit]", event, { email, userId, ip, detail, agent });
}