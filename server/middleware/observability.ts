import { defineEventHandler, getRequestURL } from "h3";
import { inc } from "../utils/metrics";
import { logger } from "../utils/logger";

export default defineEventHandler((event) => {
  const start = performance.now();
  const url = getRequestURL(event);
  const method = String(event.node.req.method ?? "GET").toUpperCase();

  event.node.res.on("finish", () => {
    const ms = Math.round(performance.now() - start);
    inc("http_requests_total");
    inc(`http_requests_duration_ms_${method}_${(event.node.res.statusCode ?? 200).toString()}`);
    if ((event.node.res.statusCode ?? 200) >= 500) {
      logger.error("http_5xx", { method, path: url.pathname, status: event.node.res.statusCode, ms });
    }
  });
});