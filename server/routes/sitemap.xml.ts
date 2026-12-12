import { defineEventHandler } from "h3";

const routes = ["/", "/layanan", "/kalkulator", "/tentang", "/kontak"];

export default defineEventHandler((event) => {
  const base = (process.env.PUBLIC_BASE_URL ?? "https://dulur.digital").replace(/\/$/, "");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${base}${r}</loc><changefreq>weekly</changefreq><priority>${r === "/" ? "1.0" : "0.8"}</priority></url>`).join("\n")}
</urlset>`;

  event.node.res.setHeader("Content-Type", "application/xml; charset=utf-8");
  return body;
});