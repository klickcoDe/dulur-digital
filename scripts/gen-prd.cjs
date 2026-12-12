const fs = require("fs");
const md = fs.readFileSync("content/prd.md", "utf8");
const esc = md.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
fs.writeFileSync(
  "server/data/prdMd.ts",
  "// Generated from PRD markdown — source of truth: content/prd.md\nexport const PRD_MD = `" + esc + "`;\n"
);
console.log("written", esc.length);
