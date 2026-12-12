import { defineEventHandler, setHeader } from "h3";

// Security headers baseline (defense-in-depth; nginx gateway juga set yang sama).
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https:",
  "connect-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests"
].join("; ");

export default defineEventHandler((event) => {
  const socket = event.node.req.socket as any;
  const forwarded = String(event.node.req.headers["x-forwarded-proto"] ?? "");
  const isHttps = forwarded === "https" || socket.encrypted === true;

  setHeader(event, "X-Content-Type-Options", "nosniff");
  setHeader(event, "X-Frame-Options", "SAMEORIGIN");
  setHeader(event, "Referrer-Policy", "strict-origin-when-cross-origin");
  setHeader(event, "Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  setHeader(event, "X-DNS-Prefetch-Control", "off");
  setHeader(event, "X-Permitted-Cross-Domain-Policies", "none");
  setHeader(event, "Cross-Origin-Opener-Policy", "same-origin");
  setHeader(event, "Cross-Origin-Resource-Policy", "same-origin");
  setHeader(event, "Content-Security-Policy", CSP);
  if (isHttps) {
    setHeader(event, "Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  }
});