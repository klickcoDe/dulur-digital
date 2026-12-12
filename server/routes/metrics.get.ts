import { defineEventHandler, setHeader, getHeader } from "h3";
import { renderMetrics } from "../utils/metrics";

export default defineEventHandler((event) => {
  const token = process.env.METRICS_TOKEN;
  if (token) {
    const auth = getHeader(event, "authorization");
    if (auth !== `Bearer ${token}`) {
      event.node.res.statusCode = 401;
      return "Unauthorized";
    }
  }
  setHeader(event, "Content-Type", "text/plain; version=0.0.4; charset=utf-8");
  return renderMetrics();
});