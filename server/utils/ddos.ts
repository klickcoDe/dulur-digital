import { getRedis } from "./redis";

export async function recordDDoSSignal(ip: string, type: "429" | "slow" | "malformed") {
  try {
    const redis = getRedis();
    const now = Date.now();
    await redis.rpush(`ddos:${ip}:recent`, `${now}:${type}`);
    await redis.ltrim(`ddos:${ip}:recent`, -1000, -1);
    await redis.expire(`ddos:${ip}:recent`, 300); // 5 menit window

    if (type === "429") {
      await redis.incr(`ddos:${ip}:429s`);
      await redis.expire(`ddos:${ip}:429s`, 300);
    }
  } catch {
    // best-effort only
  }
}

export async function getDDoSScore(ip: string): Promise<number> {
  try {
    const redis = getRedis();
    const recent = (await redis.lrange(`ddos:${ip}:recent`, 0, -1)) ?? [];
    const count429 = Number(await redis.get(`ddos:${ip}:429s`) ?? 0);
    return Math.min(recent.length + Math.floor(count429 / 2), 10000);
  } catch {
    return 0;
  }
}