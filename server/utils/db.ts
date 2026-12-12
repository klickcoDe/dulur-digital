import { Pool, type PoolClient } from "pg";
import { logger } from "./logger";

let pool: Pool | null = null;

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL ?? "postgres://dulur:dulur@localhost:5432/dulur",
      max: Number(process.env.DB_POOL_MAX ?? 10),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
      statement_timeout: 15_000,
      query_timeout: 15_000,
      keepAlive: true
    });
    pool.on("error", (err) => logger.error("db_pool_error", { error: err.message }));
  }
  return pool;
}

// Retry transien: deadlock (40P01) & serialization failure (40001)
const RETRYABLE = new Set(["40P01", "40001", "53300", "57P03"]);

export async function queryWithRetry<T = any>(
  sql: string,
  params: unknown[] = [],
  retries = 3
): Promise<{ rows: T[] }> {
  let lastErr: any;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await getPool().query(sql, params);
      return { rows: res.rows as T[] };
    } catch (e: any) {
      lastErr = e;
      const code = String(e?.code ?? "");
      if (!RETRYABLE.has(code) || attempt === retries) throw e;
      const backoff = Math.min(1000, 50 * 2 ** attempt) + Math.random() * 50;
      logger.warn("db_retry", { code, attempt, backoff });
      await new Promise((r) => setTimeout(r, backoff));
    }
  }
  throw lastErr;
}

export async function checkDb(): Promise<boolean> {
  try {
    await getPool().query("SELECT 1");
    return true;
  } catch {
    return false;
  }
}

export async function withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    await client.query("ROLLBACK").catch(() => {});
    throw e;
  } finally {
    client.release();
  }
}