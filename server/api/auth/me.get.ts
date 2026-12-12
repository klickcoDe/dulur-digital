import { defineEventHandler, createError } from "h3";
import { getAuthUser } from "../../utils/auth";

export default defineEventHandler(async (event) => {
  const user = await getAuthUser(event);
  if (!user) throw createError({ statusCode: 401, statusMessage: "Belum login" });
  return { ok: true, user };
});
