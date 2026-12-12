import { defineEventHandler, setHeader } from "h3";
import { checkDb } from "../utils/db";
import { getRedis } from "../utils/redis";

export default defineEventHandler(async (event) => {
  setHeader(event, "Content-Type", "application/json; charset=utf-8");
  const checks: Record<string, string> = { app: "ok" };
  let ok = true;

  const dbOk = await checkDb();
  checks.db = dbOk ? "ok" : "error";
  if (!dbOk) ok = false;

  try {
    const r = await getRedis().ping();
    checks.redis = r === "PONG" ? "ok" : "error";
  } catch {
    checks.redis = "error";
    ok = false;
  }

  event.node.res.statusCode = ok ? 200 : 503;
  return { ok, checks, ts: new Date().toISOString() };
});