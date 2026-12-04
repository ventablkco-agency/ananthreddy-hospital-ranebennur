#!/usr/bin/env node
/**
 * Enforces the Ananthreddy Hospitals colour and typography allowlists.
 * Raw palette literals are allowed only in design-system/brand-tokens.css.
 * Run: node scripts/check-design-tokens.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const tokenFile = path.join(root, "design-system", "brand-tokens.css");
const scanRoots = ["src", "pages", "components", "layouts", "styles"];
const extensions = new Set([".astro", ".css", ".scss", ".sass", ".ts", ".tsx", ".js", ".jsx", ".html"]);
const allowedFonts = new Set(["Manrope", "Source Sans 3", "Anek Kannada", "Noto Sans Kannada"]);
const errors = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return extensions.has(path.extname(entry.name)) ? [full] : [];
  });
}

const files = [...new Set(scanRoots.flatMap((dir) => walk(path.join(root, dir))))];
const rawColorPattern = /#[\\da-fA-F]{3,8}\\b|\\b(?:rgb|rgba|hsl|hsla)\\s*\\(/g;
const fontFamilyPattern = /font-family\\s*:\\s*([^;}]*)/gi;

for (const file of files) {
  const relative = path.relative(root, file).replaceAll(path.sep, "/");
  const source = fs.readFileSync(file, "utf8");
  for (const match of source.matchAll(rawColorPattern)) {
    errors.push(relative + ': raw colour "' + match[0] + '" — use an approved CSS token');
  }
  for (const match of source.matchAll(fontFamilyPattern)) {
    const families = match[1].trim().split(",").map((part) => part.trim().replace(/^["']|["']$/g, ""));
    for (const family of families) {
      if (["serif", "sans-serif", "monospace", "system-ui"].includes(family)) continue;
      if (!allowedFonts.has(family)) errors.push(relative + ': unapproved font family "' + family + '"');
    }
  }
}
if (!fs.existsSync(tokenFile)) errors.push("Missing design-system/brand-tokens.css");
if (errors.length) {
  console.error("Design-token check failed:\\n" + errors.map((e) => " - " + e).join("\\n"));
  process.exit(1);
}
console.log("Design-token check passed. Scanned " + files.length + " source file(s).");
