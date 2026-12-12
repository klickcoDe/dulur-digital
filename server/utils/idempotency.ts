import { getRedis } from "./redis";
import { createError } from "h3";

export type IdempotentResult<T> = { result?: T; conflict?: boolean };

export async function withIdempotency<T>(
  key: string,
  fn: () => Promise<T>,
  ttlSec = 86400
): Promise<IdempotentResult<T>> {
  if (!key) return { result: await fn() };

  if (!/^[a-zA-Z0-9_-]{8,128}$/.test(key)) {
    throw createError({ statusCode: 400, statusMessage: "Idempotency-Key tidak valid" });
  }

  const redisKey = `idem:${key}`;
  const redis = getRedis();

  // Fast-path: sudah pernah diproses → kembalikan hasil cache
  const cached = await redis.get(redisKey);
  if (cached) {
    try { return { result: JSON.parse(cached) as T }; }
    catch { return { conflict: true }; }
  }

  // Lock atomik anti race-condition (SET NX)
  const lockKey = `idem:lock:${key}`;
  const acquired = await redis.set(lockKey, "1", "EX", 30, "NX");
  if (!acquired) return { conflict: true };

  try {
    const result = await fn();
    await redis.set(redisKey, JSON.stringify(result), "EX", ttlSec);
    return { result };
  } finally {
    await redis.del(lockKey);
  }
}
