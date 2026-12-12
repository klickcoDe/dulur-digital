import { createError } from "h3";
import { getRedis } from "./redis";
import { recordDDoSSignal } from "./ddos";

const MAX_MEM_KEYS = 2000;
const mem = new Map<string, { count: number; expireAt: number }>();

function memGet(key: string) {
  const cur = mem.get(key);
  if (!cur) return undefined;
  if (cur.expireAt <= Date.now()) {
    mem.delete(key);
    return undefined;
  }
  return cur;
}
function memSet(key: string, value: { count: number; expireAt: number }) {
  if (mem.size >= MAX_MEM_KEYS && !mem.has(key)) {
    const first = mem.keys().next().value;
    if (first) mem.delete(first);
  }
  mem.set(key, value);
}

const BAN_THRESHOLD = 5;
const BAN_TTL = 900;

export async function rateLimit(
  event: any,
  key: string,
  limit: number,
  windowSec: number,
  options: { tier?: number } = {}
) {
  const limitEff = limit * (options.tier ?? 1);
  const banKey = `rl:ban:${key.split(":")[0] || key}`;
  try {
    const redis = getRedis();
    const banned = await redis.get(banKey);
    if (banned) throw createError({ statusCode: 429, statusMessage: "Dilarang sementara. Tunggu beberapa menit." });

    const used = await redis.incr(key);
    if (used === 1) await redis.expire(key, windowSec);
    if (used > limitEff) {
      recordDDoSSignal(key.split(":").slice(-1)[0] || "unknown", "429").catch(() => {});
      const viol = await redis.incr(`${banKey}:v`);
      if (!(await redis.get(`${banKey}:blocked`))) {
        await redis.set(`${banKey}:blocked`, "1");
        await redis.expire(`${banKey}:blocked`, BAN_TTL);
      }
      if (viol >= BAN_THRESHOLD) {
        await redis.set(banKey, "1", "EX", BAN_TTL);
      }
      throw createError({ statusCode: 429, statusMessage: "Terlalu banyak permintaan. Tunggu beberapa saat." });
    }
  } catch (e: any) {
    if (e?.statusCode === 429) throw e;
    const now = Date.now();
    const cur = memGet(key);
    const fresh = !cur || cur.expireAt <= now;
    const count = fresh ? 1 : cur.count + 1;
    const expireAt = fresh ? now + windowSec * 1000 : cur.expireAt;
    memSet(key, { count, expireAt });
    if (count > limitEff) {
      throw createError({ statusCode: 429, statusMessage: "Terlalu banyak permintaan. Tunggu beberapa saat." });
    }
  }
}
