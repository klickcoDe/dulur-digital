import { defineEventHandler, getHeader, setHeader } from "h3";

const ALLOWED = (process.env.CORS_ORIGINS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

export default defineEventHandler((event) => {
  const origin = String(getHeader(event, "origin") ?? "");
  if (!origin) return; // same-origin request, no CORS needed

  const allowed = ALLOWED.length === 0 ? true : ALLOWED.includes(origin);
  if (!allowed) return;

  setHeader(event, "Access-Control-Allow-Origin", origin);
  setHeader(event, "Access-Control-Allow-Credentials", "true");
  setHeader(event, "Vary", "Origin");

  const method = String(event.node.req.method ?? "").toUpperCase();
  if (method === "OPTIONS") {
    setHeader(event, "Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    setHeader(event, "Access-Control-Allow-Headers", "Content-Type, Authorization, Idempotency-Key");
    setHeader(event, "Access-Control-Max-Age", 86400);
    event.node.res.statusCode = 204;
    event.node.res.end();
  }
});