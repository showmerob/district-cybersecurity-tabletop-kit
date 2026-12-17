#!/usr/bin/env node
/**
 * Verification script for the Cybersecurity Tabletop and Incident Response Kit.
 * Checks:
 *  1. Every .md file (excluding tools/README.md) has a sibling .html file.
 *  2. All four tabletop scenarios exist in docs/scenarios/.
 *  3. Every printables/*.html has sibling .pdf and .png files.
 *  4. No broken relative href/src links in any .html file.
 *  5. Every rendered doc HTML page has nav and breadcrumbs.
 *  6. No em dashes (\u2014), en dashes (\u2013), or patterns in tools/.denylist.local (if present).
 *  7. AI product names (Gemini, ChatGPT, Claude, Copilot, NotebookLM) appear only in the AI guide.
 *  8. At least 4 Mermaid diagrams rendered across docs.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const errors = [];
let htmlCount = 0;
let mdCount = 0;
let mermaidCount = 0;

function walk(dirRel, out = []) {
  const abs = dirRel ? path.join(ROOT, ...dirRel.split("/")) : ROOT;
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const rel = dirRel ? `${dirRel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (rel === "tools/node_modules" || rel === "assets/vendor") continue;
      walk(rel, out);
    } else if (entry.isFile()) {
      out.push(rel);
    }
  }
  return out;
}

const allFiles = walk("");

// 1. Check .md -> .html parity (exclude tools/README.md)
for (const rel of allFiles) {
  if (rel.endsWith(".md") && !rel.startsWith("tools/")) {
    mdCount++;
    const sibling = rel.replace(/\.md$/, ".html");
    if (!fs.existsSync(path.join(ROOT, ...sibling.split("/")))) {
      errors.push(`Missing HTML sibling for ${rel}: expected ${sibling}`);
    }
  }
}

// 2. Check all 4 tabletop scenarios exist
const scenarioFiles = allFiles.filter(
  (rel) =>
    rel.startsWith("docs/scenarios/") &&
    /\/0[1-4]-.*\.md$/.test(rel)
);
if (scenarioFiles.length !== 4) {
  errors.push(`Expected 4 numbered tabletop scenario Markdown files in docs/scenarios/, found ${scenarioFiles.length}`);
}

// 3. Check printables HTML -> PDF & PNG
const printableHtmls = allFiles.filter((rel) => rel.startsWith("printables/") && rel.endsWith(".html"));
if (printableHtmls.length < 3) {
  errors.push(`Expected at least 3 printable HTML files in printables/, found ${printableHtmls.length}`);
}
for (const rel of printableHtmls) {
  const base = rel.replace(/\.html$/, "");
  for (const ext of [".pdf", ".png"]) {
    const target = base + ext;
    const abs = path.join(ROOT, ...target.split("/"));
    if (!fs.existsSync(abs) || fs.statSync(abs).size < 1000) {
      errors.push(`Missing or empty printable output: ${target}`);
    }
  }
}

// 4. Check relative links in HTML files + Mermaid count + nav/breadcrumbs on generated pages
const attrRegex = /(?:href|src)="([^"]+)"/gi;
for (const rel of allFiles) {
  if (!rel.endsWith(".html")) continue;
  htmlCount++;
  const abs = path.join(ROOT, ...rel.split("/"));
  const text = fs.readFileSync(abs, "utf8");

  const mMatches = text.match(/<pre class="mermaid">/g);
  if (mMatches) mermaidCount += mMatches.length;

  const isStandalone = rel === "index.html" || rel === "404.html" || rel.startsWith("printables/");
  if (!isStandalone) {
    if (!text.includes('class="breadcrumbs"')) {
      errors.push(`Missing breadcrumbs in ${rel}`);
    }
    if (!text.includes('aria-label="Site navigation"')) {
      errors.push(`Missing site navigation in ${rel}`);
    }
  }

  let m;
  while ((m = attrRegex.exec(text)) !== null) {
    const raw = m[1];
    if (/^(?:https?:|mailto:|tel:|#|data:|javascript:)/i.test(raw)) continue;
    const clean = raw.split("#")[0].split("?")[0];
    if (!clean) continue;
    const resolved = path.resolve(path.dirname(abs), clean);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken link in ${rel}: "${raw}" -> ${path.relative(ROOT, resolved)}`);
    }
  }
}

// 5. Forbidden strings check
const forbidden = [
  { name: "em dash (U+2014)", regex: /\u2014/ },
  { name: "en dash (U+2013)", regex: /\u2013/ }
];

const denylistRel = "tools/.denylist.local";
const denylistAbs = path.join(ROOT, ...denylistRel.split("/"));
if (fs.existsSync(denylistAbs)) {
  const lines = fs.readFileSync(denylistAbs, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    forbidden.push({ name: `denylist pattern /${line}/i`, regex: new RegExp(line, "i") });
  }
} else {
  console.log(`Note: No local denylist found at ${denylistRel}; skipping denylist check.`);
}

const aiProductRegex = /\b(Gemini|ChatGPT|Claude|Copilot|NotebookLM)\b/i;
const aiAllowedFiles = new Set([
  "docs/using-with-ai-tools.md",
  "docs/using-with-ai-tools.html",
  "tools/check-site.mjs"
]);

const textExts = new Set([".md", ".html", ".json", ".svg", ".css", ".js", ".mjs", ".txt", ".csv"]);
for (const rel of allFiles) {
  if (rel === denylistRel) continue;
  const ext = path.extname(rel).toLowerCase();
  if (!textExts.has(ext) && rel !== "LICENSE" && rel !== ".gitignore") continue;
  const text = fs.readFileSync(path.join(ROOT, ...rel.split("/")), "utf8");
  for (const rule of forbidden) {
    if (rule.regex.test(text)) {
      errors.push(`Forbidden ${rule.name} found in ${rel}`);
    }
  }
  if (!aiAllowedFiles.has(rel) && aiProductRegex.test(text)) {
    errors.push(`AI product name found outside AI guide in ${rel}`);
  }
}

if (mermaidCount < 4) {
  errors.push(`Expected at least 4 Mermaid diagrams, found ${mermaidCount}`);
}

console.log(
  `Checked ${mdCount} Markdown docs, ${htmlCount} HTML files, ${scenarioFiles.length} scenarios, ${printableHtmls.length} printables, ${mermaidCount} Mermaid diagrams.`
);
if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} issue(s):`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
} else {
  console.log("ALL CHECKS PASSED.");
}
