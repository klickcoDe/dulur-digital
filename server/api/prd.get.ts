import { defineEventHandler } from "h3";
import { marked } from "marked";
import { PRD_MD } from "../data/prdMd";

export default defineEventHandler(async () => {
  return { ok: true, html: await marked.parse(PRD_MD) };
});
