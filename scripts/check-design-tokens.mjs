#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const tokenFile = path.join(root, "design-system", "brand-tokens.css");
const scanRoots = ["src", "pages", "components", "layouts", "styles"];
const extensions = new Set([".astro", ".css", ".scss", ".sass", ".ts", ".tsx", ".js", ".jsx", ".html"]);
const allowedFonts = new Set(["Manrope", "Source Sans 3", "Anek Kannada", "Noto Sans Kannada"]);
const allowedFontTokens = new Set([
  "--font-display",
  "--font-body",
  "--font-en-display",
  "--font-en-body",
  "--font-kn-display",
  "--font-kn-body",
]);
const allowedColourTokens = new Set([
  "--brand-navy",
  "--brand-cyan",
  "--brand-teal",
  "--surface-soft",
  "--surface-mist",
  "--surface-white",
  "--text-primary",
  "--text-secondary",
  "--color-primary",
  "--color-accent",
  "--color-accent-readable",
  "--color-page",
  "--color-surface",
  "--color-surface-muted",
  "--color-text",
  "--color-text-muted",
  "--color-border",
  "--color-focus",
]);
const errors = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return extensions.has(path.extname(entry.name)) ? [full] : [];
  });
}

function isApprovedToken(value, allowedTokens) {
  const match = value.match(/^var\((--[a-z-]+)\)$/);
  return Boolean(match && allowedTokens.has(match[1]));
}

function isApprovedTokenExpression(value, allowedTokens) {
  const references = [...value.matchAll(/var\((--[a-z-]+)\)/g)].map((match) => match[1]);
  if (references.length === 0 || references.some((token) => !allowedTokens.has(token))) return false;
  const withoutTokens = value.replace(/var\(--[a-z-]+\)/g, "");
  if (/#[0-9a-fA-F]{3,8}|(?:rgb|rgba|hsl|hsla)\s*\(/i.test(withoutTokens)) return false;
  if (/\b(?:white|black|red|blue|green|yellow|orange|purple|pink|gray|grey|silver|maroon|navy|teal|aqua|fuchsia|lime|olive)\b/i.test(withoutTokens)) return false;
  return true;
}

const files = [...new Set(scanRoots.flatMap((dir) => walk(path.join(root, dir))))];
const rawColourPattern = /#[0-9a-fA-F]{3,8}|(?:rgb|rgba|hsl|hsla)[ \t]*\(/g;
const fontFamilyPattern = /font-family[ \t]*:[ \t]*([^;}]+)/gi;
const colourPropertyPattern = /(?:^|[;{])\s*(?:color|background(?:-color)?|border-color|outline-color|fill|stroke)\s*:\s*([^;}]+)/g;
const safeCssValues = new Set(["inherit", "initial", "unset", "revert", "currentcolor", "transparent", "none"]);

for (const file of files) {
  const relative = path.relative(root, file).replaceAll(path.sep, "/");
  const source = fs.readFileSync(file, "utf8");

  for (const match of source.matchAll(rawColourPattern)) {
    errors.push(relative + ': raw colour "' + match[0] + '" — use an approved design token');
  }

  for (const match of source.matchAll(fontFamilyPattern)) {
    const families = match[1].trim().split(",").map((part) => part.trim().replace(/^["']|["']$/g, ""));
    for (const family of families) {
      if (["serif", "sans-serif", "monospace", "system-ui"].includes(family)) continue;
      if (safeCssValues.has(family.toLowerCase())) continue;
      if (allowedFonts.has(family)) continue;
      if (isApprovedToken(family, allowedFontTokens)) continue;
      errors.push(relative + ': unapproved font family "' + family + '"');
    }
  }

  for (const match of source.matchAll(colourPropertyPattern)) {
    const value = match[1].trim();
    if (safeCssValues.has(value.toLowerCase())) continue;
    if (isApprovedToken(value, allowedColourTokens) || isApprovedTokenExpression(value, allowedColourTokens)) continue;
    if (/^var\(--[a-z-]+\)$/.test(value)) {
      errors.push(relative + ': unapproved colour token "' + value + '"');
      continue;
    }
    errors.push(relative + ': colour value "' + value + '" — use an approved design token');
  }
}

if (!fs.existsSync(tokenFile)) errors.push("Missing design-system/brand-tokens.css");

if (errors.length) {
  console.error("Design-token check failed:\n" + errors.map((error) => " - " + error).join("\n"));
  process.exit(1);
}

console.log("Design-token check passed. Scanned " + files.length + " source file(s).");
