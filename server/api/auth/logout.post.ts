import { defineEventHandler, getCookie } from "h3";
import { clearAuthCookies } from "../../utils/auth";
import { logSecurityEvent } from "../../utils/audit";

export default defineEventHandler(async (event) => {
  const refresh = getCookie(event, "refresh_token");
  if (refresh) {
    await logSecurityEvent("logout", undefined, undefined, undefined, "user logged out");
  }
  clearAuthCookies(event);
  return { ok: true };
});