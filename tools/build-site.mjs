#!/usr/bin/env node
/**
 * Static site and printables generator for the Cybersecurity Tabletop and Incident Response Kit.
 * Run from the repository root: node tools/build-site.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const KIT_NAME = "Cybersecurity Tabletop and Incident Response Kit";

const JOURNEY_STEPS = [
  { num: 1, label: "Govern (GV)" },
  { num: 2, label: "Identify (ID)" },
  { num: 3, label: "Protect (PR)" },
  { num: 4, label: "Detect (DE)" },
  { num: 5, label: "Respond (RS)" },
  { num: 6, label: "Recover (RC)" }
];

const JOURNEY_MAP = {
  "start-here.md": { steps: [1, 2, 3, 4, 5, 6], pill: "Start Here in 15 Minutes", tone: "accent" },
  "docs/index.md": { steps: [1, 2, 3, 4, 5, 6], pill: "All 6 CSF 2.0 Functions", tone: "primary" },
  "docs/standards-alignment.md": { steps: [1, 2, 3, 4, 5, 6], pill: "CSF 2.0 + CCRE + SP 800-61r3", tone: "primary" },
  "docs/incident-response-playbook.md": { steps: [4, 5, 6], pill: "Detect, Respond & Recover", tone: "alert" },
  "docs/role-cards.md": { steps: [1, 5, 6], pill: "Roles & First 60 Minutes", tone: "secondary" },
  "docs/multi-agency-coordination.md": { steps: [1, 2, 5], pill: "Govern, Identify & Respond", tone: "accent" },
  "docs/sample-after-action-report.md": { steps: [2, 6], pill: "Completed Sample (Fictional)", tone: "recovery" },
  "docs/scenarios/index.md": { steps: [2, 3, 4, 5, 6], pill: "SP 800-84 Tabletop Suite", tone: "accent" },
  "docs/scenarios/facilitator-guide.md": { steps: [1, 2, 3], pill: "Plan, Conduct & Improve", tone: "accent" },
  "docs/scenarios/01-phishing-account-takeover.md": { steps: [3, 4, 5], pill: "Scenario 01: 60 to 90 min", tone: "alert" },
  "docs/scenarios/02-districtwide-ransomware.md": { steps: [4, 5, 6], pill: "Scenario 02: 60 to 90 min", tone: "alert" },
  "docs/scenarios/03-vendor-data-breach.md": { steps: [1, 4, 5], pill: "Scenario 03: 60 to 90 min", tone: "alert" },
  "docs/scenarios/04-public-server-zero-day.md": { steps: [2, 3, 4, 5], pill: "Scenario 04: 60 to 90 min", tone: "alert" },
  "docs/scenarios/05-ai-accelerated-intrusion.md": { steps: [3, 4, 5], pill: "Scenario 05: 60 to 90 min", tone: "alert" },
  "templates/after-action-report.md": { steps: [2, 6], pill: "ID.IM Improvement", tone: "recovery" },
  "templates/comms-templates.md": { steps: [5, 6], pill: "RS.CO & RC.CO Comms", tone: "secondary" },
  "templates/emergency-patch-preauthorization.md": { steps: [1, 3, 5], pill: "GV.RR & PR.PS Pre-Auth", tone: "secondary" },
  "CUSTOMIZE.md": { steps: [1, 2, 3], pill: "Customize & Adopt", tone: "primary" }
};

const WIDE_PAGES = new Set([
  "start-here.md",
  "docs/standards-alignment.md",
  "docs/incident-response-playbook.md",
  "docs/role-cards.md",
  "docs/multi-agency-coordination.md",
  "docs/sample-after-action-report.md",
  "docs/scenarios/index.md",
  "docs/sources.md"
]);

const CORE_DOWNLOAD_MAP = {
  "docs/incident-response-playbook.md": {
    slug: "incident-response-playbook",
    label: "Incident Response Playbook",
    isDefault: true
  },
  "docs/role-cards.md": {
    slug: "role-cards",
    label: "Incident Response Role Cards"
  },
  "docs/multi-agency-coordination.md": {
    slug: "multi-agency-coordination",
    label: "Multi-Agency Coordination Guide"
  },
  "templates/after-action-report.md": {
    slug: "after-action-report",
    label: "After-Action Report and Improvement Plan"
  },
  "templates/comms-templates.md": {
    slug: "comms-templates",
    label: "Incident Communications Templates"
  },
  "templates/emergency-patch-preauthorization.md": {
    slug: "emergency-patch-preauthorization",
    label: "Emergency Security Patching Pre-Authorization"
  }
};

const SAMPLE_DOWNLOAD_MAP = {
  "docs/sample-after-action-report.md": {
    samplePdf: "downloads/pdf/sample-after-action-report.pdf",
    blankWord: "downloads/word/after-action-report.docx",
    blankPdf: "downloads/pdf/after-action-report.pdf",
    blankHtml: "templates/after-action-report.html"
  }
};

const EXCEL_CSV_SLUGS = new Set([
  "contact-roster",
  "incident-log",
  "pre-tabletop-gap-log",
  "tabletop-readiness-checklist"
]);

const FRIENDLY_PLACEHOLDER_PAIRS = [
  ["{{DISTRICT_NAME}}", "[Your district name]"],
  ["{{DISTRICT_SHORT}}", "[Short district name]"],
  ["{{SCHOOL_YEAR}}", "[School year]"],
  ["{{EFFECTIVE_DATE}}", "[Effective date]"],
  ["{{REVIEW_DATE}}", "[Annual review date]"],
  ["{{CONTACT_EMAIL}}", "[Contact email]"],
  ["{{PRIVACY_EMAIL}}", "[Privacy contact email]"],
  ["{{STATE_NAME}}", "[State name]"],
  ["{{SUPERINTENDENT_NAME}}", "[Superintendent name]"],
  ["[District name]", "[Your district name]"],
  ["[Out-of-band bridge / phone line]", "[Your backup phone bridge or text group]"],
  ["[Cyber insurer 24/7 hotline]", "[Your cyber insurance 24/7 hotline and policy number]"],
  ["[IT help desk / reporting channel]", "[Your IT help desk phone or reporting link]"],
  ["[Public status URL]", "[Your public status web page]"],
  ["[District readiness archive location]", "[Your district readiness folder or offline binder]"],
  ["[District IT Security / Change Management Policy & Incident Response Playbook]", "[Your district IT security policy and playbook name]"],
  ["[Name, Title, Out-of-Band Cell / Backup Contact]", "[Full name, title, cell phone, and backup email]"],
  ["[Name, Title]", "[Full name and job title]"],
  ["[Cell # / Backup Email]", "[Cell phone number and backup email]"],
  ["[CIO / IT Director name]", "[Your CIO or IT Director name]"],
  ["[Designated backup name]", "[Your designated backup name]"],
  ["[Superintendent name or CIO / IT Director name]", "[Superintendent or IT Director name]"],
  ["[Communications / PIO name and contact]", "[Your Communications Lead name and contact]"],
  ["[Communications / PIO name]", "[Your Communications Lead name]"],
  ["[PIO phone or email]", "[Your Communications Office phone or email]"],
  ["[Privacy / Family support email or phone]", "[Your district privacy or family support contact]"],
  ["[School name]", "[Your school name]"],
  ["[Vendor name]", "[Affected vendor name]"],
  ["[YYYY-MM-DD, e.g., 2026-11-12, 90 minutes]", "[Exercise date and duration, e.g., 2026-11-12, 90 minutes]"],
  ["[YYYY-MM-DD, Scenario #]", "[Next exercise date and scenario number]"],
  ["[YYYY-MM-DD HH:MM TZ]", "[Date, time, and time zone]"],
  ["[YYYY-MM-DD HH:MM]", "[Date and time]"],
  ["[YYYY-MM-DD]", "[Date: YYYY-MM-DD]"]
];

const PRINTABLE_MAP = {
  "start-here.md": {
    base: "getting-started-checklist",
    label: "One-Page Getting Started Checklist",
    summary: "Print or download a single-page US Letter checklist walking your leadership team through picking your first document, editing in Word or Google Docs, completing offline contacts, reviewing with legal counsel, and setting an annual tabletop review."
  },
  "docs/incident-response-playbook.md": [
    {
      base: "first-hour-incident-response",
      label: "First-Hour Incident Response One-Pager",
      summary: "Print or download a one-page desk reference with the SEV-1 to SEV-4 matrix, minutes 0 to 60 checklist, isolation and evidence rules, external escalation contacts, and ransom demand guidance."
    },
    {
      base: "emergency-patch-preauthorization",
      label: "Emergency Patch Pre-Authorization One-Pager",
      summary: "Print or download a one-page pre-authorization form signed ahead of time by the Superintendent granting IT leadership or a designated backup authority to install emergency security patches and authorize brief service interruptions outside normal maintenance windows."
    }
  ],
  "docs/scenarios/facilitator-guide.md": [
    {
      base: "facilitator-quick-reference",
      label: "Facilitator Quick Reference One-Pager",
      summary: "Print or download a one-page facilitator guide covering the 60 to 90 minute agenda, facilitator/note taker/evaluator roles, no-fault ground rules, stall recovery prompts, and hotwash debrief questions."
    },
    {
      base: "pre-tabletop-contact-audit",
      label: "10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit",
      summary: "Print or download a one-page fill-in audit card to verify out-of-band emergency contacts, assign first-hour network isolation and family-communication ownership, and log gaps with 7-day fix owners before the exercise clock starts."
    }
  ],
  "docs/role-cards.md": {
    base: "role-cards-quick-sheet",
    label: "Role Cards Quick Sheet One-Pager",
    summary: "Print or download a one-page summary of first-60-minute duties for all eight district incident role cards (including Pre-Named Isolation Authority) plus an out-of-band bridge and delegation fill-in strip."
  },
  "templates/emergency-patch-preauthorization.md": {
    base: "emergency-patch-preauthorization",
    label: "Emergency Patch Pre-Authorization One-Pager",
    summary: "Print or download a single-page US Letter pre-authorization form signed in advance by the Superintendent, IT leadership, and designated backup for emergency security patching outside normal maintenance windows."
  }
};

const CALLOUT_ICONS = {
  "callout-note": '<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  "callout-warning": '<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  "callout-attribution": '<svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Google Drive copies of the editable templates (data/google-drive-copies.json).
// Each entry maps a template slug to the native Google Doc or Sheet that backs its
// "Make a Google Docs copy" or "Make a Google Sheets copy" link.
const GOOGLE_DRIVE_COPIES = (() => {
  const file = path.join(ROOT, "data", "google-drive-copies.json");
  if (!fs.existsSync(file)) return { docs: {}, sheets: {} };
  return JSON.parse(fs.readFileSync(file, "utf8"));
})();

function googleDocsCopyButton(slug) {
  const entry = GOOGLE_DRIVE_COPIES.docs && GOOGLE_DRIVE_COPIES.docs[slug];
  if (!entry || !entry.id) return "";
  const href = "https://docs.google.com/document/d/" + entry.id + "/copy";
  return '<a class="btn btn-secondary" href="' + escapeAttr(href) + '" target="_blank" rel="noopener">Make a Google Docs copy</a>';
}

function appendGoogleSheetsCopyLinks(html, mdRelPath) {
  // On the Start Here page, add a "Make a Google Sheets copy" link after each
  // spreadsheet's Excel download link. Other pages keep their Excel links as they are.
  if (mdRelPath !== "start-here.md") return html;
  const sheets = GOOGLE_DRIVE_COPIES.sheets || {};
  return html.replace(/<a\s+href="([^"]*downloads\/excel\/([a-z0-9-]+)\.xlsx)"[^>]*>[\s\S]*?<\/a>/gi, (match, _href, slug) => {
    const entry = sheets[slug];
    if (!entry || !entry.id) return match;
    const href = "https://docs.google.com/spreadsheets/d/" + entry.id + "/copy";
    return match + ' | <a href="' + escapeAttr(href) + '" target="_blank" rel="noopener">Make a Google Sheets copy</a>';
  });
}

function appendGoogleDocsCopyLinks(html, mdRelPath) {
  // On the Start Here page, add a one-click Google Docs copy beside each mapped Word template.
  if (mdRelPath !== "start-here.md") return html;
  const docs = GOOGLE_DRIVE_COPIES.docs || {};
  let featured = false;
  let featuredLink = "";
  let featuredOffset = -1;
  const updated = html.replace(/<strong><a href="downloads\/word\/([a-z0-9-]+)\.docx">[^<]*<\/a><\/strong>|<a href="downloads\/word\/([a-z0-9-]+)\.docx">[^<]*<\/a>/gi, (match, boldSlug, plainSlug, offset) => {
    const slug = boldSlug || plainSlug;
    const entry = docs[slug];
    if (!entry || !entry.id) return match;
    const label = "Make a Google Docs copy of " + (entry.title || slug);
    const href = "https://docs.google.com/document/d/" + entry.id + "/copy";
    const common = ' href="' + escapeAttr(href) + '" target="_blank" rel="noopener" aria-label="' + escapeAttr(label) + '">Make a Google Docs copy</a>';
    if (!featured) {
      featured = true;
      featuredLink = '<a class="btn btn-secondary"' + common;
      featuredOffset = offset + match.length;
      return match;
    }
    return match + ' | <a' + common;
  });
  if (featuredLink) {
    const endOfItem = updated.indexOf("</li>", featuredOffset);
    if (endOfItem !== -1) {
      const insertAt = endOfItem + "</li>".length;
      return updated.slice(0, insertAt) + "<li>" + featuredLink + "</li>" + updated.slice(insertAt);
    }
    return updated.slice(0, featuredOffset) + " " + featuredLink + updated.slice(featuredOffset);
  }
  return updated;
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

function stripHtml(html) {
  return String(html)
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function slugify(text) {
  const base = stripHtml(text)
    .toLowerCase()
    .replace(/\{\{|\}\}/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "section";
}

function toPosix(p) {
  return p.split(path.sep).join("/");
}

function fileExists(relPath) {
  return fs.existsSync(path.join(ROOT, ...relPath.split("/")));
}

function relHref(fromHtmlPath, targetPath) {
  const fromDir = path.posix.dirname(fromHtmlPath);
  const rel = path.posix.relative(fromDir, targetPath);
  return rel || path.posix.basename(targetPath);
}

/* ============================================================================
 * PRINT-READY ONE-PAGER GENERATORS (printables/*.html)
 * ========================================================================== */

const PRINTABLE_BASE_CSS = `
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    @page { size: letter portrait; margin: 0.35in; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 9.4pt;
      line-height: 1.28;
      color: #0F172A;
      background: #E2E8F0;
    }
    @media screen {
      body { min-height: 100vh; display: flex; justify-content: center; align-items: flex-start; padding: 20px 14px; }
      .page { width: 8.5in; min-height: 11in; background: #FFFFFF; padding: 0.35in; display: flex; flex-direction: column; box-shadow: 0 12px 32px rgba(11, 31, 58, 0.16); border-radius: 6px; }
    }
    @media print {
      body { background: #FFFFFF; color: #0F172A; }
      .page { width: 100%; min-height: 10.25in; padding: 0; display: flex; flex-direction: column; box-shadow: none; }
      h1, h2, h3, .panel-head { break-after: avoid; page-break-after: avoid; }
      .panel, .strip, .card-header, .card-footer { break-inside: avoid; page-break-inside: avoid; }
      table.mini thead { display: table-header-group; }
      table.mini tr, table.mini td, table.mini th { break-inside: avoid; page-break-inside: avoid; }
    }
    .card-header {
      background: var(--accent, #0B1F3A);
      color: #FFFFFF;
      border-radius: 10px 10px 0 0;
      padding: 11px 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .badge {
      display: inline-block;
      background: #FFFFFF;
      color: var(--accent, #0B1F3A);
      font-size: 7.6pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 2px 8px;
      border-radius: 999px;
      margin-bottom: 4px;
    }
    h1 { font-size: 16pt; font-weight: 800; line-height: 1.12; color: #FFFFFF; }
    .meta { font-size: 8.1pt; color: rgba(255,255,255,0.92); margin-top: 3px; }
    .tagline-box {
      background: rgba(11, 31, 58, 0.32);
      border: 1.5px solid rgba(255,255,255,0.38);
      border-radius: 8px;
      padding: 7px 10px;
      width: 2.5in;
      flex-shrink: 0;
      font-size: 8.4pt;
      line-height: 1.25;
      color: #FFFFFF;
    }
    .stripe { height: 5px; background: var(--stripe, #0E7490); margin-bottom: 9px; border-radius: 0 0 4px 4px; }
    main { flex: 1; display: flex; flex-direction: column; gap: 7.5px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 7px; }
    .panel {
      border: 1.3px solid #CBD5E1;
      border-top: 3.5px solid var(--panel-accent, var(--accent, #0B1F3A));
      border-radius: 7px;
      padding: 7.5px 9.5px;
      background: #FFFFFF;
    }
    .panel--tint { background: #EDF2F8; border-color: #B8CBE0; --panel-accent: #0B1F3A; }
    .panel--teal { background: #ECFEFF; border-color: #A5F3FC; --panel-accent: #0E7490; }
    .panel--alert { background: #FFF7ED; border-color: #FED7AA; --panel-accent: #C2410C; }
    .panel--green { background: #F0FDF4; border-color: #BBF7D0; --panel-accent: #166534; }
    .panel-head {
      font-size: 8.9pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: var(--panel-accent, var(--accent, #0B1F3A));
      margin-bottom: 4.5px;
    }
    ul.list, ol.list { padding-left: 15px; display: flex; flex-direction: column; gap: 3px; font-size: 8.6pt; }
    table.mini { width: 100%; border-collapse: collapse; font-size: 8.2pt; }
    table.mini th, table.mini td { border: 1px solid #CBD5E1; padding: 3.2px 5px; text-align: left; vertical-align: top; }
    table.mini th { background: #EDF2F8; font-weight: 700; color: #0B1F3A; }
    .sev-tag { display: inline-block; font-weight: 800; padding: 1px 5px; border-radius: 4px; font-size: 7.8pt; }
    .sev-1 { background: #C2410C; color: #FFFFFF; }
    .sev-2 { background: #FFF7ED; color: #C2410C; border: 1px solid #C2410C; }
    .sev-3 { background: #ECFEFF; color: #0E7490; border: 1px solid #0E7490; }
    .sev-4 { background: #F1F5F9; color: #334155; border: 1px solid #94A3B8; }
    .strip {
      border-radius: 7px;
      padding: 6.5px 9.5px;
      border: 1.3px solid #B8CBE0;
      background: #F8FAFC;
      font-size: 8.4pt;
      line-height: 1.3;
    }
    .card-footer {
      margin-top: auto;
      padding-top: 6px;
      border-top: 1.3px solid #CBD5E1;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      font-size: 7.7pt;
      color: #475569;
    }
`;

function generatePrintables() {
  const dir = path.join(ROOT, "printables");
  fs.mkdirSync(dir, { recursive: true });
  const generated = [];

  // 1. First-Hour Incident Response One-Pager
  const firstHourHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>First-Hour Incident Response One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #0B1F3A; --stripe: #C2410C; }
${PRINTABLE_BASE_CSS}
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">Desk Reference | Incident Playbook</span>
        <h1>First-Hour Incident Response Checklist</h1>
        <div class="meta">[District name] | Out-of-Band Bridge: ______________________ | Incident Log: templates/incident-log.csv</div>
      </div>
      <div class="tagline-box"><strong>Golden Rule:</strong> Stabilize, preserve evidence, and move to out-of-band comms. Never delete logs or pay ransom without leadership, counsel, insurer, and law enforcement.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="panel">
        <h2 class="panel-head">1. Severity Triage Matrix (Kit Default, Confirm Locally)</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:11%">Level</th><th style="width:36%">Criteria &amp; Examples</th><th style="width:27%">Immediate Notifications</th><th style="width:26%">Decision Authority</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="sev-tag sev-1">SEV-1</span></td><td><strong>Critical:</strong> Active ransomware, domain/IdP compromise, confirmed student/staff PII theft, multi-school outage.</td><td>CIO, Cyber Lead, Superintendent, Legal, PIO, Cyber Insurer, MS-ISAC, CISA, FBI/Law Enforcement.</td><td>Superintendent (school ops) &amp; CIO (isolation/shutdown) with Counsel.</td></tr>
            <tr><td><span class="sev-tag sev-2">SEV-2</span></td><td><strong>High:</strong> Compromised admin or multiple staff accounts, exploited public server, vendor breach notice affecting district.</td><td>CIO, Cyber Lead, Legal/Privacy, Cabinet liaison, Cyber Insurer (notice check), MS-ISAC.</td><td>CIO / IT Director &amp; Cybersecurity Lead; Legal for privacy/notice.</td></tr>
            <tr><td><span class="sev-tag sev-3">SEV-3</span></td><td><strong>Medium:</strong> Single non-admin phished account, isolated malware on one endpoint, contained unauthorized access attempt.</td><td>Cybersecurity Lead, IT Operations, affected building/department supervisor.</td><td>Cybersecurity Lead / IT Operations Lead.</td></tr>
            <tr><td><span class="sev-tag sev-4">SEV-4</span></td><td><strong>Low:</strong> Unsuccessful phishing wave, blocked scan, policy violation with no data or system exposure.</td><td>IT Security queue; summary in weekly security review.</td><td>IT Security / Help Desk analyst.</td></tr>
          </tbody>
        </table>
      </section>

      <div class="grid-3">
        <section class="panel panel--alert">
          <h2 class="panel-head">Minutes 0 to 15: Verify &amp; Open</h2>
          <ul class="list">
            <li>[ ] Confirm adverse event is real (check second source; rule out outage).</li>
            <li>[ ] Assign initial severity (SEV-1 to SEV-4).</li>
            <li>[ ] Name Incident Commander &amp; Scribe; open <code>incident-log.csv</code> with UTC/local timestamps.</li>
            <li>[ ] Move response team to out-of-band phone/SMS/bridge if email or IdP is suspect.</li>
            <li>[ ] Capture live volatile state before rebooting anything.</li>
          </ul>
        </section>

        <section class="panel panel--teal">
          <h2 class="panel-head">Minutes 15 to 30: Contain &amp; Preserve</h2>
          <ul class="list">
            <li>[ ] Isolate affected endpoints/VLANs (prefer network quarantine over power-off).</li>
            <li>[ ] Disable compromised accounts, revoke active SSO/OAuth sessions, check mailbox rules.</li>
            <li>[ ] Snapshot/export IdP, firewall, EDR, and cloud audit logs before rotation.</li>
            <li>[ ] Protect and verify offline/immutable backups.</li>
            <li>[ ] Brief Superintendent &amp; Legal on verified facts only.</li>
          </ul>
        </section>

        <section class="panel panel--tint">
          <h2 class="panel-head">Minutes 30 to 60: Escalate &amp; Hold</h2>
          <ul class="list">
            <li>[ ] Call cyber insurer hotline (request panel IR firm &amp; breach counsel before signing third-party contracts).</li>
            <li>[ ] Notify MS-ISAC, CISA, and local law enforcement / FBI IC3 for SEV-1 or confirmed intrusion.</li>
            <li>[ ] Draft holding statement (PIO + Legal review); do not speculate on root cause or scope.</li>
            <li>[ ] Confirm school operations status with Principals &amp; Finance/Ops.</li>
            <li>[ ] Set next command briefing cadence (every 60 to 120 min).</li>
          </ul>
        </section>
      </div>

      <div class="grid-2">
        <section class="panel">
          <h2 class="panel-head">2. Evidence Preservation &amp; Offline Tradeoffs</h2>
          <ul class="list">
            <li><strong>Preserve before wiping:</strong> Never reimage a host or delete a compromised mailbox before forensic copies and logs are secured.</li>
            <li><strong>Chain of custody:</strong> Log who collected each artifact, exact timestamp, hash (if available), storage location, and every handoff.</li>
            <li><strong>Taking systems offline:</strong> Isolate first when spread is active; coordinate shutdown of life-safety, phones, HVAC, or bell/PA systems with Facilities and Superintendent.</li>
          </ul>
        </section>

        <section class="panel panel--alert">
          <h2 class="panel-head">3. Ransom Demands &amp; Legal Notice Rules</h2>
          <ul class="list">
            <li><strong>Ransom guidance:</strong> FBI and CISA strongly discourage paying ransom; payment does not guarantee recovery or deletion of stolen data.</li>
            <li><strong>No solo engagement:</strong> Never reply to threat actors or negotiate without Superintendent, Legal Counsel, Cyber Insurer, and Law Enforcement.</li>
            <li><strong>Breach notice:</strong> Do not declare a legal "data breach" in public or email until Legal Counsel confirms facts against state law and FERPA.</li>
          </ul>
        </section>
      </div>

      <section class="strip">
        <strong>Fill-In Emergency Contacts (Keep Printed Copy Offline):</strong><br>
        CIO / IT Director: ______________________ | Cyber Lead: ______________________ | Superintendent: ______________________<br>
        Legal Counsel: _________________________ | Cyber Insurer 24/7 Hotline &amp; Policy #: _______________________________________<br>
        MS-ISAC SOC: __________________________ | CISA Regional / cisa.gov/report | FBI Field Office / ic3.gov | Local Police: ____________
      </section>
    </main>

    <footer class="card-footer">
      <span>Cybersecurity Tabletop and Incident Response Kit | Full playbook &amp; decision trees: docs/incident-response-playbook.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "first-hour-incident-response.html"), firstHourHtml, "utf8");
  generated.push("printables/first-hour-incident-response.html");

  // 2. Facilitator Quick Reference One-Pager
  const facilitatorHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Facilitator Quick Reference One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #0E7490; --stripe: #0B1F3A; }
${PRINTABLE_BASE_CSS}
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">NIST SP 800-84 Exercise Aid</span>
        <h1>Tabletop Facilitator Quick Reference</h1>
        <div class="meta">Scenario: ___________________________ | Date: ____________ | Facilitator: ___________________ | Note Taker: ___________________</div>
      </div>
      <div class="tagline-box"><strong>Core Principle:</strong> Test the plan, not the people. Every gap found in a tabletop is a win you did not have to pay for in a real incident.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="panel">
        <h2 class="panel-head">1. Standard 60 to 90 Minute Exercise Run-of-Show</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:15%">Clock</th><th style="width:22%">Segment</th><th style="width:63%">Facilitator Actions &amp; Pacing Notes</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>-10 to 0 min</strong></td><td>Room, Packet &amp; Audit</td><td>Run the 10-Minute Pre-Tabletop Contact &amp; Ownership Audit (<code>pre-tabletop-contact-audit.pdf</code>). Distribute role cards, incident log, and contact roster. Verify timer, note taker, and stop phrase.</td></tr>
            <tr><td><strong>0 to 10 min</strong></td><td>Welcome &amp; Ground Rules</td><td>State exercise objectives and CSF 2.0 focus. Read no-fault rules aloud. Confirm participants speak for their role using today's real policies, not ideal future tools.</td></tr>
            <tr><td><strong>T+0 (10 min)</strong></td><td>Inject 1: Initial Signal</td><td>Read Inject 1 verbatim. Ask IT/Cyber to triage severity and name Incident Commander. Keep room from jumping ahead to recovery.</td></tr>
            <tr><td><strong>T+15 (12 min)</strong></td><td>Inject 2: Escalation</td><td>Introduce scope expansion. Pull in Superintendent, Legal, and Ops/Principals. Test out-of-band comms and containment tradeoffs.</td></tr>
            <tr><td><strong>T+30 (12 min)</strong></td><td>Inject 3: Complication</td><td>Introduce operational, media, vendor, or ransom twist. Check decision authority, insurer call, and draft holding statement.</td></tr>
            <tr><td><strong>T+45 (12 min)</strong></td><td>Inject 4: Pressure Peak</td><td>Force a hard call (offline systems, law enforcement, board/family update, evidence preservation). Log unresolved policy questions.</td></tr>
            <tr><td><strong>T+60 (10 min)</strong></td><td>Inject 5: Recovery &amp; Hand-Off</td><td>Shift to eradication verification, clean restore order, and sustained comms. Optionally run T+75 inject for 90-minute sessions.</td></tr>
            <tr><td><strong>Final 15 min</strong></td><td>Hotwash Debrief</td><td>Collect immediate reactions while fresh: 3 strengths, 3 gaps, top 3 30-day actions. Assign AAR owner before dismissing the room.</td></tr>
          </tbody>
        </table>
      </section>

      <div class="grid-2">
        <section class="panel panel--tint">
          <h2 class="panel-head">2. Exercise Control Roles (SP 800-84)</h2>
          <ul class="list">
            <li><strong>Facilitator:</strong> Controls pacing, reads injects, draws out quieter roles, parks side-tangents in a "parking lot", protects the blameless tone.</li>
            <li><strong>Note Taker / Scribe:</strong> Records timestamped decisions, missing contacts, unclear authorities, and verbatim policy questions in the incident log.</li>
            <li><strong>Evaluator:</strong> Observes actions against expected objectives and CSF 2.0 categories; scores readiness evidence for the AAR and CoSN CCRE CR.</li>
            <li><strong>Participants:</strong> Respond in role using actual current capabilities ("play the district we have today").</li>
          </ul>
        </section>

        <section class="panel panel--teal">
          <h2 class="panel-head">3. Ground Rules (Read Aloud at Start)</h2>
          <ul class="list">
            <li><strong>No-fault learning environment:</strong> We are testing plans, playbooks, and handoffs, never grading individuals.</li>
            <li><strong>No fighting the scenario:</strong> Accept injects as given even if you think a control would have blocked it; note the control as a strength and keep moving.</li>
            <li><strong>No real-world panic:</strong> Prefix any live phone or email test with "EXERCISE, EXERCISE, EXERCISE" or simulate external calls in the room.</li>
            <li><strong>Real-world stop phrase:</strong> Say "REAL-WORLD PAUSE" immediately if an actual district emergency occurs during the drill.</li>
          </ul>
        </section>
      </div>

      <div class="grid-2">
        <section class="panel panel--alert">
          <h2 class="panel-head">4. Prompts When Discussion Stalls or Drifts</h2>
          <ul class="list">
            <li><em>"Assume that tool is unavailable right now. What is Plan B?"</em></li>
            <li><em>"Who specifically has authority to make that call if the [Role] is unreachable?"</em></li>
            <li><em>"Let's hear from [Principals / PIO / Legal / Finance]: what do you need from IT in the next 15 minutes?"</em></li>
            <li><em>"Good question for the parking lot. Given only what we know at T+30, what decision do we make right now?"</em></li>
          </ul>
        </section>

        <section class="panel panel--green">
          <h2 class="panel-head">5. Hotwash Debrief &amp; CCRE Evidence Capture</h2>
          <ul class="list">
            <li>What worked well today that we should protect and repeat?</li>
            <li>Where did handoffs, contact numbers, or decision authority stall?</li>
            <li>Which assumption turned out to be missing from our written playbook?</li>
            <li><strong>Within 10 business days:</strong> Publish <code>templates/after-action-report.md</code> with owners and target dates, then file the AAR as evidence for your CoSN CCRE CR ratings.</li>
          </ul>
        </section>
      </div>
    </main>

    <footer class="card-footer">
      <span>Cybersecurity Tabletop and Incident Response Kit | Full guide: docs/scenarios/facilitator-guide.html</span>
      <span>Content: CC BY 4.0 | Aligned to NIST SP 800-84</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "facilitator-quick-reference.html"), facilitatorHtml, "utf8");
  generated.push("printables/facilitator-quick-reference.html");

  // 3. Role Cards Quick Sheet One-Pager
  const roleCardsHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Role Cards Quick Sheet One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #13325B; --stripe: #0E7490; }
${PRINTABLE_BASE_CSS}
    .card-header { padding: 9.5px 14px; }
    h1 { font-size: 15pt; }
    .stripe { margin-bottom: 7px; }
    main { gap: 6.5px; }
    .panel { padding: 6.5px 8.5px; }
    table.mini { font-size: 7.9pt; }
    table.mini th, table.mini td { padding: 2.8px 4.8px; line-height: 1.22; }
    ul.list { font-size: 8.2pt; gap: 2.5px; }
    .strip { padding: 5.5px 8.5px; font-size: 8pt; line-height: 1.35; }
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">Quick Sheet | 8 District Roles</span>
        <h1>Incident Response Role Cards Summary</h1>
        <div class="meta">[District name] | Use during tabletops and real SEV-1 / SEV-2 activations | Full checklists: docs/role-cards.html</div>
      </div>
      <div class="tagline-box"><strong>Clarity Under Pressure:</strong> Every role has a clear lane, a backup designee, and a first-60-minute checklist before an incident begins.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="panel">
        <h2 class="panel-head">First-60-Minute Responsibilities Across All Eight District Role Cards</h2>
        <table class="mini">
          <thead>
            <tr><th style="width:21%">District Role</th><th style="width:24%">Core Authority &amp; Lane</th><th style="width:55%">First-60-Minute Priority Actions</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. CIO / IT Director</strong><br><span style="color:#475569">Technical IC</span></td>
              <td>Technical Incident Commander; approves system isolation and recovery order with Superintendent.</td>
              <td>Open incident log &amp; out-of-band bridge; validate severity; authorize containment/isolation; brief Superintendent &amp; Legal; initiate cyber insurer/IR firm request; set 60-min tech sync.</td>
            </tr>
            <tr>
              <td><strong>2. Cybersecurity Lead</strong><br><span style="color:#475569">Triage &amp; Containment</span></td>
              <td>Leads detection, scoping, containment, forensic preservation, and threat hunting.</td>
              <td>Verify IOCs and scope; quarantine affected hosts/accounts; revoke sessions/tokens; preserve volatile memory and cloud/EDR/IdP logs with chain of custody; protect offline backups; report to MS-ISAC/CISA.</td>
            </tr>
            <tr>
              <td><strong>3. Superintendent / Cabinet</strong><br><span style="color:#475569">Executive Authority</span></td>
              <td>Final authority on school closures, operational continuity, board briefings, and ransom policy.</td>
              <td>Receive initial verified brief; decide instructional/school-day continuity; activate Cabinet &amp; Board President alert; approve external holding statement; back Legal/Insurer/Law Enforcement escalation.</td>
            </tr>
            <tr>
              <td><strong>4. Communications / PIO</strong><br><span style="color:#475569">Internal &amp; Public Comms</span></td>
              <td>Owns single-voice messaging for staff, families, board, and media; monitors rumors.</td>
              <td>Draft verified holding statement (no speculation); route all copy through Legal &amp; CIO for accuracy; prepare backup delivery channel if district email/site is down; set update schedule &amp; media intake line.</td>
            </tr>
            <tr>
              <td><strong>5. Legal / Data Privacy Officer</strong><br><span style="color:#475569">Compliance &amp; Privilege</span></td>
              <td>Guides statutory breach duties, FERPA/state privacy review, insurer/IR engagement, and privilege.</td>
              <td>Direct breach counsel engagement via cyber insurer; advise on legal privilege and evidence holds; review vendor DPA notice clauses; vet all external statements; track statutory notification clocks.</td>
            </tr>
            <tr>
              <td><strong>6. Building Principals</strong><br><span style="color:#475569">Campus Operations</span></td>
              <td>Leads building continuity, classroom instruction fallback, student safety, and staff calm.</td>
              <td>Verify bell/PA, phones, doors, and student safety systems; activate paper attendance/offline lesson plans; route staff tech reports to one channel; reinforce "no social media speculation"; brief office staff.</td>
            </tr>
            <tr>
              <td><strong>7. Finance / Operations</strong><br><span style="color:#475569">Continuity &amp; Emergency Spend</span></td>
              <td>Protects payroll, banking, procurement, transportation, nutrition, and facilities continuity.</td>
              <td>Verify payroll/AP/wire-transfer controls and bank fraud alerts; confirm cyber insurance policy number &amp; deductible; authorize emergency IR/hardware spend; coordinate bus routing, nutrition, and building systems.</td>
            </tr>
            <tr>
              <td><strong>8. Pre-Named Isolation Authority</strong><br><span style="color:#475569">Designated Backup</span></td>
              <td>Written pre-approved authority to isolate systems ("pull the plug") when CIO or Superintendent is unreachable.</td>
              <td>Log out-of-band outreach attempts until trigger window expires; check life-safety (911 phones, doors, PA) per Decision Tree 2; execute surgical or broad isolation while preserving volatile state; log time, reason &amp; systems in <code>incident-log.csv</code>; notify leaders once reachable.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <div class="grid-2">
        <section class="panel panel--teal">
          <h2 class="panel-head">Cross-Role Handoff Rules</h2>
          <ul class="list">
            <li><strong>One verified source of truth:</strong> All roles work from the same timestamped status log maintained by the Scribe.</li>
            <li><strong>Separate facts from hypotheses:</strong> Label unconfirmed details clearly as "unverified" in every Cabinet and PIO update.</li>
            <li><strong>Name a deputy for every role:</strong> Record a primary and backup designee on <code>templates/contact-roster.csv</code> and verify isolation authority on <code>pre-tabletop-contact-audit.pdf</code>.</li>
          </ul>
        </section>

        <section class="panel panel--alert">
          <h2 class="panel-head">Universal "Do Not" Guardrails (All Roles)</h2>
          <ul class="list">
            <li>Do not discuss containment steps or unverified data exposure on compromised district email or chat.</li>
            <li>Do not promise families or media that "no data was accessed" before forensics confirm scope.</li>
            <li>Do not paste incident logs, IPs, hostnames, or student/staff PII into consumer AI tools.</li>
          </ul>
        </section>
      </div>

      <section class="strip">
        <strong>Local Command, Bridge &amp; Isolation Authority Assignment (Fill In Before Storing Offline):</strong><br>
        Out-of-Band Voice / SMS Channel: ____________________________________ | Physical Command Room: _________________________<br>
        Primary / Backup Scribe: ____________________________________________ | Last Roster Verification Date: ___________________<br>
        Pre-Named Isolation Primary / Backup: ________________________________ | Attempt Window: ______ min | Pre-Auth Date: ________
      </section>
    </main>

    <footer class="card-footer">
      <span>Cybersecurity Tabletop and Incident Response Kit | Full role cards: docs/role-cards.html | Audit: printables/pre-tabletop-contact-audit.html</span>
      <span>Content: CC BY 4.0 | Print and keep offline</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "role-cards-quick-sheet.html"), roleCardsHtml, "utf8");
  generated.push("printables/role-cards-quick-sheet.html");

  // 4. 10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit
  const preTabletopAuditHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>10-Minute Pre-Tabletop Contact &amp; First-Hour Ownership Audit | ${KIT_NAME}</title>
  <style>
    :root { --accent: #0B1F3A; --stripe: #0E7490; }
${PRINTABLE_BASE_CSS}
    .card-header { padding: 9px 13px; }
    h1 { font-size: 14pt; line-height: 1.15; }
    .tagline-box { width: 2.45in; padding: 6px 9px; font-size: 8pt; line-height: 1.24; }
    .stripe { margin-bottom: 6px; }
    main { gap: 6px; }
    .audit-meta-strip {
      display: grid;
      grid-template-columns: 1.25fr 0.85fr 1fr 1.25fr;
      gap: 6px;
      border: 1.3px solid #B8CBE0;
      background: #EDF2F8;
      border-radius: 6px;
      padding: 5px 8px;
      font-size: 7.9pt;
      color: #0F172A;
    }
    .audit-meta-field { display: flex; flex-direction: column; gap: 2px; }
    .audit-meta-label { font-size: 7pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: #0B1F3A; }
    .audit-meta-line { border-bottom: 1px solid #64748B; min-height: 12px; font-size: 7.8pt; color: #475569; }
    .panel { padding: 6px 8.5px; }
    .panel-head { display: flex; justify-content: space-between; align-items: baseline; font-size: 8.5pt; margin-bottom: 4px; }
    .panel-time { font-size: 7.4pt; font-weight: 700; text-transform: none; letter-spacing: 0; color: #475569; }
    .panel-note { font-size: 7.7pt; color: #334155; margin-bottom: 4px; line-height: 1.25; }
    table.mini { font-size: 7.7pt; }
    table.mini th, table.mini td { padding: 2.8px 4.5px; line-height: 1.2; }
    .chk {
      display: inline-block;
      width: 8.5px;
      height: 8.5px;
      border: 1.2px solid #0B1F3A;
      border-radius: 1.5px;
      background: #FFFFFF;
      vertical-align: -1px;
      margin-right: 3px;
    }
    .chk-group { white-space: nowrap; margin-right: 6px; display: inline-block; }
    .offline-check {
      margin-top: 4.5px;
      padding: 4.5px 7px;
      border: 1px dashed #0E7490;
      border-radius: 5px;
      background: #F8FAFC;
      font-size: 7.7pt;
      line-height: 1.28;
    }
    .write-line {
      display: inline-block;
      border-bottom: 1px solid #64748B;
      min-width: 72px;
      height: 10px;
      vertical-align: baseline;
    }
    .write-line--wide { min-width: 155px; }
    .gap-row td { height: 19px; vertical-align: middle; }
    .gap-types { font-size: 7.1pt; color: #334155; white-space: nowrap; }
    .gap-types .chk { width: 7.5px; height: 7.5px; margin-right: 2px; }
    .gap-types span { margin-right: 4px; }
    .card-footer { padding-top: 5px; font-size: 7.4pt; }
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">Pre-Exercise Readiness Check | 10-Minute Audit</span>
        <h1>10-Minute Pre-Tabletop Contact &amp; First-Hour Ownership Audit</h1>
        <div class="meta">Run during Week -1 prep and again in the 10 minutes before the exercise clock starts. Fix stale contacts and unassigned roles early.</div>
      </div>
      <div class="tagline-box"><strong>10-Minute Timer Guide:</strong><br>~4 min Out-of-Band Contacts<br>~4 min First-Hour Ownership<br>~2 min Post-Audit Gap Log</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="audit-meta-strip" aria-label="Audit header details">
        <div class="audit-meta-field">
          <span class="audit-meta-label">District Name</span>
          <span class="audit-meta-line">[District name]</span>
        </div>
        <div class="audit-meta-field">
          <span class="audit-meta-label">Audit Date</span>
          <span class="audit-meta-line"></span>
        </div>
        <div class="audit-meta-field">
          <span class="audit-meta-label">Auditor (Name / Role)</span>
          <span class="audit-meta-line"></span>
        </div>
        <div class="audit-meta-field">
          <span class="audit-meta-label">Exercise Date &amp; Scenario</span>
          <span class="audit-meta-line"></span>
        </div>
      </section>

      <section class="panel">
        <h2 class="panel-head">
          <span>1. Out-of-Band Contact List Freshness Check</span>
          <span class="panel-time">Target: ~4 minutes</span>
        </h2>
        <p class="panel-note">Confirm working cell numbers, personal/backup emails, policy/portal references, and after-hours escalation order before relying on the roster.</p>
        <table class="mini">
          <thead>
            <tr>
              <th style="width:27%">Role or External Agency</th>
              <th style="width:30%">Out-of-Band Details Verified</th>
              <th style="width:9%">Esc. Order #</th>
              <th style="width:16%">Last Verified Date</th>
              <th style="width:18%">Verified By</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Superintendent</strong></td>
              <td><span class="chk-group"><span class="chk"></span>Cell #</span><span class="chk-group"><span class="chk"></span>Backup email</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>CIO / IT Lead</strong></td>
              <td><span class="chk-group"><span class="chk"></span>Cell #</span><span class="chk-group"><span class="chk"></span>Backup email</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Communications Director</strong></td>
              <td><span class="chk-group"><span class="chk"></span>Cell #</span><span class="chk-group"><span class="chk"></span>Backup email</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Legal / Board Liaison</strong></td>
              <td><span class="chk-group"><span class="chk"></span>Cell #</span><span class="chk-group"><span class="chk"></span>Backup email</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Facilities / Safety</strong></td>
              <td><span class="chk-group"><span class="chk"></span>Cell #</span><span class="chk-group"><span class="chk"></span>Backup email</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Cyber Insurance Carrier</strong></td>
              <td><span class="chk-group"><span class="chk"></span>24/7 hotline</span><span class="chk-group"><span class="chk"></span>Policy ref #</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>State/Regional CISA, MS-ISAC &amp; K12 SIX</strong></td>
              <td><span class="chk-group"><span class="chk"></span>Hotline/portal</span><span class="chk-group"><span class="chk"></span>Member/rep</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Local Law Enforcement</strong></td>
              <td><span class="chk-group"><span class="chk"></span>24/7 / cyber desk</span><span class="chk-group"><span class="chk"></span>Liaison</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <div class="offline-check">
          <strong>Offline / Printed Copy Check:</strong> Is a current printed or offline copy stored somewhere reachable if email, the directory, or the network is down?
          <span class="chk-group" style="margin-left:5px"><span class="chk"></span>Yes</span><span class="chk-group"><span class="chk"></span>No (log gap below)</span><br>
          Offline binder / storage location: <span class="write-line write-line--wide"></span> &nbsp;|&nbsp; Printed copy date: <span class="write-line"></span> &nbsp;|&nbsp; Checked by: <span class="write-line"></span>
        </div>
      </section>

      <section class="panel panel--teal">
        <h2 class="panel-head">
          <span>2. First-Hour Decision &amp; Family-Communication Ownership Check</span>
          <span class="panel-time">Target: ~4 minutes</span>
        </h2>
        <p class="panel-note">Explicitly name both the primary owner and backup BEFORE the exercise clock starts so first-hour decisions do not stall.</p>
        <table class="mini">
          <thead>
            <tr>
              <th style="width:37%">First-Hour Decision Authority or Backup Channel</th>
              <th style="width:9%">Assigned</th>
              <th style="width:27%">Primary Owner / Channel</th>
              <th style="width:27%">Named Backup / Fallback</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Authorize network isolation</strong> (segment/disconnect during active spread; see Role Card 8)</td>
              <td style="text-align:center"><span class="chk"></span></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Approve first holding statement</strong> to families &amp; staff within 60 minutes</td>
              <td style="text-align:center"><span class="chk"></span></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Backup family-notification channel</strong> if primary SIS / messaging is unavailable</td>
              <td style="text-align:center"><span class="chk"></span></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Own media updates</strong> (press inquiries, public status updates, rumor control)</td>
              <td style="text-align:center"><span class="chk"></span></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Own board updates</strong> (Board President alert and executive briefings)</td>
              <td style="text-align:center"><span class="chk"></span></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="panel panel--alert">
        <h2 class="panel-head">
          <span>3. Post-Audit Gap Log</span>
          <span class="panel-time">Target: ~2 minutes</span>
        </h2>
        <p class="panel-note">Capture stale numbers, unassigned roles, or missing offline copies before the tabletop begins. <strong>Rule:</strong> Every gap gets a named fix owner and a due date no later than 7 days out.</p>
        <table class="mini">
          <thead>
            <tr>
              <th style="width:30%">Gap Found</th>
              <th style="width:30%">Type (Check One)</th>
              <th style="width:17%">Fix Owner</th>
              <th style="width:13%">Due Date (within 7d)</th>
              <th style="width:10%">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr class="gap-row">
              <td></td>
              <td class="gap-types"><span><span class="chk"></span>Stale contact</span><span><span class="chk"></span>Unassigned role</span><br><span><span class="chk"></span>Missing offline copy</span><span><span class="chk"></span>Other</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr class="gap-row">
              <td></td>
              <td class="gap-types"><span><span class="chk"></span>Stale contact</span><span><span class="chk"></span>Unassigned role</span><br><span><span class="chk"></span>Missing offline copy</span><span><span class="chk"></span>Other</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr class="gap-row">
              <td></td>
              <td class="gap-types"><span><span class="chk"></span>Stale contact</span><span><span class="chk"></span>Unassigned role</span><br><span><span class="chk"></span>Missing offline copy</span><span><span class="chk"></span>Other</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr class="gap-row">
              <td></td>
              <td class="gap-types"><span><span class="chk"></span>Stale contact</span><span><span class="chk"></span>Unassigned role</span><br><span><span class="chk"></span>Missing offline copy</span><span><span class="chk"></span>Other</span></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>

    <footer class="card-footer">
      <span>Cybersecurity Tabletop and Incident Response Kit | Master roster: templates/contact-roster.csv | Gap log CSV: templates/pre-tabletop-gap-log.csv</span>
      <span>Guide: docs/scenarios/facilitator-guide.html | Content: CC BY 4.0</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "pre-tabletop-contact-audit.html"), preTabletopAuditHtml, "utf8");
  generated.push("printables/pre-tabletop-contact-audit.html");

  // 5. Emergency Security Patching Pre-Authorization One-Pager
  const emergencyPatchHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Emergency Security Patching Pre-Authorization | ${KIT_NAME}</title>
  <style>
    :root { --accent: #0B1F3A; --stripe: #C2410C; }
${PRINTABLE_BASE_CSS}
    .card-header { padding: 9px 13px; }
    h1 { font-size: 14.4pt; line-height: 1.14; }
    .tagline-box { width: 2.55in; padding: 6px 9px; font-size: 7.8pt; line-height: 1.24; }
    .stripe { margin-bottom: 6px; }
    main { gap: 5.5px; }
    .meta-strip {
      display: grid;
      grid-template-columns: 1.55fr 0.9fr 1fr 1.15fr;
      gap: 6px;
      border: 1.3px solid #B8CBE0;
      background: #EDF2F8;
      border-radius: 6px;
      padding: 5px 8px;
      font-size: 7.8pt;
      color: #0F172A;
    }
    .meta-field { display: flex; flex-direction: column; gap: 2px; }
    .meta-label { font-size: 6.8pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: #0B1F3A; }
    .meta-line { border-bottom: 1px solid #64748B; min-height: 12px; font-size: 7.7pt; color: #475569; }
    .panel { padding: 5.8px 8.5px; }
    .panel-head { font-size: 8.3pt; margin-bottom: 3.5px; }
    .panel-copy { font-size: 7.9pt; line-height: 1.27; color: #1E293B; }
    ul.list { padding-left: 14px; gap: 2.2px; font-size: 7.9pt; line-height: 1.24; }
    table.mini { font-size: 7.5pt; }
    table.mini th, table.mini td { padding: 2.6px 4.5px; line-height: 1.18; }
    .log-row td { height: 15.5px; }
    .sig-row td { height: 22px; vertical-align: bottom; }
    .cadence-strip {
      border-radius: 6px;
      padding: 4.8px 8px;
      border: 1.2px solid #B8CBE0;
      background: #F8FAFC;
      font-size: 7.7pt;
      line-height: 1.25;
    }
    .card-footer { padding-top: 4.5px; font-size: 7.1pt; }
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">Signed in Advance | Standing Authority</span>
        <h1>Emergency Security Patching Pre-Authorization</h1>
        <div class="meta">Authorizes IT leadership or a designated backup to install urgent security updates outside scheduled maintenance windows.</div>
      </div>
      <div class="tagline-box"><strong>Why Sign Ahead of Time:</strong> CVE disclosures rose from 48,150 in 2025 to 119,000+ through Dec. 16, 2026, and exploitation now occurs within minutes to hours (CoSN, Dec. 2026).</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="meta-strip" aria-label="Pre-authorization document details">
        <div class="meta-field">
          <span class="meta-label">District Name</span>
          <span class="meta-line">[District name]</span>
        </div>
        <div class="meta-field">
          <span class="meta-label">Effective Date</span>
          <span class="meta-line"></span>
        </div>
        <div class="meta-field">
          <span class="meta-label">Review / Expiration Date</span>
          <span class="meta-line"></span>
        </div>
        <div class="meta-field">
          <span class="meta-label">Policy / Playbook Ref</span>
          <span class="meta-line"></span>
        </div>
      </section>

      <section class="panel panel--tint">
        <h2 class="panel-head">1. Purpose Statement</h2>
        <p class="panel-copy">This standing authorization, signed in advance by the Superintendent of <strong>[District name]</strong>, empowers IT leadership - or a named designated backup - to apply urgent security patches, deploy vendor mitigations, and authorize necessary short service interruptions outside scheduled maintenance windows without waiting for additional executive approval when immediate action is needed to protect district systems, campuses, and student or staff data.</p>
      </section>

      <div class="grid-2">
        <section class="panel">
          <h2 class="panel-head">2. Qualifying Scope (Systems &amp; Patch Types)</h2>
          <ul class="list">
            <li><strong>Qualifying triggers:</strong> Actively exploited vulnerabilities (CISA, MS-ISAC, or vendor alerts), critical/high flaws with rapid exploit windows, or vendor out-of-band emergency security updates and workarounds.</li>
            <li><strong>Covered systems:</strong> Internet-facing portals and web servers, identity/SSO, VPN/remote access, firewalls and edge appliances, domain controllers, SIS/ERP/payroll servers, backup systems, and critical endpoints.</li>
          </ul>
        </section>

        <section class="panel panel--teal">
          <h2 class="panel-head">3. Pre-Authorized Actions</h2>
          <ul class="list">
            <li>Install emergency vendor security updates, firmware patches, or urgent firewall/WAF/access-restriction mitigations outside normal maintenance windows without waiting for additional approval.</li>
            <li>Authorize necessary brief service interruptions, controlled restarts, or temporary portal suspension.</li>
            <li>Capture logs/snapshots before patching if prior compromise is suspected, and verify no attacker persistence remains.</li>
          </ul>
        </section>
      </div>

      <section class="panel">
        <h2 class="panel-head">4. Authorized Personnel (IT Leadership &amp; Designated Backup)</h2>
        <table class="mini">
          <thead>
            <tr>
              <th style="width:31%">Authorized Role</th>
              <th style="width:39%">Named Person &amp; Title</th>
              <th style="width:30%">Out-of-Band Cell / Backup Contact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary: IT Leadership</strong> (CIO / IT Director)</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>Designated Backup</strong> (acts if Primary unreachable)</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="panel panel--alert">
        <h2 class="panel-head">5. Life-Safety, Essential Services Coordination &amp; Communication Expectations</h2>
        <ul class="list">
          <li><strong>Verify life-safety and essential services before cutting shared connectivity:</strong> Coordinate with Facilities / Safety and affected building leads to confirm fallback for <strong>phones and 911 calling, intercoms / bell / PA, exterior door access and security controls, emergency communications, and active state testing windows</strong>.</li>
          <li><strong>Notify stakeholders as soon as practicable:</strong> Alert the <strong>Superintendent, Building Principals (for campus impacts), and Communications / PIO</strong> - ahead of any user-facing disruption whenever feasible - with affected services, expected duration, fallback guidance, and confirmation once normal operations resume.</li>
        </ul>
      </section>

      <section class="panel">
        <h2 class="panel-head">6. Emergency Patch Documentation Log (Log Within 24 Hours)</h2>
        <table class="mini">
          <thead>
            <tr>
              <th style="width:13%">Date / Time</th>
              <th style="width:17%">System(s)</th>
              <th style="width:15%">CVE / Advisory</th>
              <th style="width:18%">Reason / Urgency</th>
              <th style="width:17%">Interruption &amp; Duration</th>
              <th style="width:20%">Notified Parties &amp; Verifier</th>
            </tr>
          </thead>
          <tbody>
            <tr class="log-row"><td></td><td></td><td></td><td></td><td></td><td></td></tr>
            <tr class="log-row"><td></td><td></td><td></td><td></td><td></td><td></td></tr>
            <tr class="log-row"><td></td><td></td><td></td><td></td><td></td><td></td></tr>
          </tbody>
        </table>
      </section>

      <div class="cadence-strip">
        <strong>7. Review Cadence (Kit default, set locally):</strong> Review and re-sign <strong>annually</strong>, immediately upon turnover of the Superintendent, IT Leadership, or Designated Backup, or after any emergency patching event or tabletop after-action review. Keep a signed copy in the offline incident binder alongside <code>templates/contact-roster.csv</code> and <code>docs/role-cards.html</code> (Role Card 8).
      </div>

      <section class="panel">
        <h2 class="panel-head">8. Advance Signatures</h2>
        <table class="mini">
          <thead>
            <tr>
              <th style="width:28%">Role</th>
              <th style="width:28%">Printed Name &amp; Title</th>
              <th style="width:30%">Signature</th>
              <th style="width:14%">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr class="sig-row">
              <td><strong>Superintendent</strong> (Signed in Advance)</td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr class="sig-row">
              <td><strong>IT Leadership</strong> (CIO / IT Director)</td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr class="sig-row">
              <td><strong>Designated Backup</strong></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>

    <footer class="card-footer">
      <span>Grounded in CoSN (Dec. 2026), "When Cybersecurity Maintenance Takes Priority Over Scheduled Maintenance" | Template: templates/emergency-patch-preauthorization.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "emergency-patch-preauthorization.html"), emergencyPatchHtml, "utf8");
  generated.push("printables/emergency-patch-preauthorization.html");

  // 6. One-Page Getting Started Checklist
  const gettingStartedHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Getting Started Checklist One-Pager | ${KIT_NAME}</title>
  <style>
    :root { --accent: #0B1F3A; --stripe: #0E7490; }
${PRINTABLE_BASE_CSS}
    .card-header { padding: 10px 14px; }
    h1 { font-size: 15.5pt; line-height: 1.15; }
    .tagline-box { width: 2.55in; padding: 6.5px 9.5px; font-size: 8.2pt; line-height: 1.25; }
    .stripe { margin-bottom: 8px; }
    main { gap: 7px; }
    .step-panel {
      border: 1.3px solid #CBD5E1;
      border-left: 4.5px solid var(--step-accent, #0B1F3A);
      border-radius: 7px;
      padding: 7px 10px;
      background: #FFFFFF;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .step-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 4px;
    }
    .step-title {
      font-size: 9.2pt;
      font-weight: 800;
      color: var(--step-accent, #0B1F3A);
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .step-time {
      font-size: 7.7pt;
      font-weight: 700;
      color: #475569;
    }
    .chk {
      display: inline-block;
      width: 9px;
      height: 9px;
      border: 1.3px solid #0B1F3A;
      border-radius: 2px;
      background: #FFFFFF;
      vertical-align: -1px;
      margin-right: 5px;
    }
    .check-list {
      list-style: none;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
      font-size: 8.5pt;
      line-height: 1.28;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: 1.3fr 1fr 1fr 1fr;
      gap: 8px;
      border: 1.3px solid #B8CBE0;
      background: #EDF2F8;
      border-radius: 7px;
      padding: 7px 10px;
      font-size: 8pt;
    }
    .meta-cell { display: flex; flex-direction: column; gap: 3px; }
    .meta-label { font-size: 7pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: #0B1F3A; }
    .meta-line { border-bottom: 1px solid #64748B; min-height: 13px; }
  </style>
</head>
<body>
  <div class="page">
    <header class="card-header">
      <div>
        <span class="badge">No-GitHub Quick Start | 15-Minute Onboarding</span>
        <h1>Getting Started Checklist: District Cybersecurity Kit</h1>
        <div class="meta">A plain-language 5-step path to adopt editable Word, PDF, and Excel templates without GitHub or technical setup.</div>
      </div>
      <div class="tagline-box"><strong>Start Small, Win Early:</strong> Download one Word template today, fill in your district blanks, and put a printed copy in your offline binder.</div>
    </header>
    <div class="stripe" aria-hidden="true"></div>

    <main>
      <section class="step-panel" style="--step-accent:#0B1F3A; background:#F8FAFC;">
        <div class="step-head">
          <span class="step-title">Step 1. Pick Your First Document</span>
          <span class="step-time">~3 minutes</span>
        </div>
        <ul class="check-list">
          <li><span class="chk"></span><strong>Default first choice:</strong> Start with the <strong>Incident Response Playbook</strong> (<code>incident-response-playbook.docx</code>) for SEV-1 to SEV-4 triage, first-hour steps, decision trees, and ransom guardrails.</li>
          <li><span class="chk"></span>Or grab all 6 core Word templates at once in the <strong>Starter Word Kit (.zip)</strong> from <code>start-here.html</code>.</li>
          <li><span class="chk"></span>Optional: Skim the <strong>Completed Sample After-Action Report (Oak Ridge Public Schools)</strong> to see what a finished document looks like.</li>
        </ul>
      </section>

      <section class="step-panel" style="--step-accent:#0E7490; background:#ECFEFF;">
        <div class="step-head">
          <span class="step-title">Step 2. Download and Edit (Word or Google Docs)</span>
          <span class="step-time">~5 minutes</span>
        </div>
        <ul class="check-list">
          <li><span class="chk"></span><strong>Microsoft Word:</strong> Click <strong>Download Word (.docx)</strong> on any core template page and save a district copy in your secure leadership folder.</li>
          <li><span class="chk"></span><strong>Google Docs:</strong> Click <strong>Download Word (.docx)</strong>, upload the file to Google Drive, then right-click and choose <strong>Open with &gt; Google Docs</strong>.</li>
          <li><span class="chk"></span><strong>Spreadsheets:</strong> Download the formatted <strong>Excel (.xlsx)</strong> versions of the Contact Roster, Incident Log, Gap Log, and Readiness Checklist (next to each CSV).</li>
        </ul>
      </section>

      <section class="step-panel" style="--step-accent:#13325B;">
        <div class="step-head">
          <span class="step-title">Step 3. Fill In District Blanks &amp; Offline Contacts</span>
          <span class="step-time">~15 to 30 minutes</span>
        </div>
        <ul class="check-list">
          <li><span class="chk"></span>Search for highlighted blanks like <strong>[Your district name]</strong> and replace them with your district's real titles, channels, and procedures.</li>
          <li><span class="chk"></span>Complete <code>contact-roster.xlsx</code> with primary and backup contacts for all 8 incident roles, cyber insurance 24/7 hotline, MS-ISAC, CISA, and local law enforcement.</li>
          <li><span class="chk"></span>Name a <strong>Pre-Named Isolation Authority</strong> (Role Card 8) and prepare the one-page <strong>Emergency Patch Pre-Authorization</strong> for advance Superintendent signature.</li>
        </ul>
      </section>

      <section class="step-panel" style="--step-accent:#C2410C; background:#FFF7ED;">
        <div class="step-head">
          <span class="step-title">Step 4. Review with Stakeholders &amp; Legal Counsel</span>
          <span class="step-time">1 short leadership meeting</span>
        </div>
        <ul class="check-list">
          <li><span class="chk"></span><strong>Superintendent &amp; CIO:</strong> Confirm SEV-1 to SEV-4 thresholds, school-closure authority, and emergency network isolation rules.</li>
          <li><span class="chk"></span><strong>Legal Counsel &amp; Privacy Officer:</strong> Confirm state breach notification timelines, FERPA rules, legal privilege, and cyber insurance notice terms (this kit is not legal advice).</li>
          <li><span class="chk"></span><strong>Communications / PIO, Principals &amp; Finance:</strong> Pre-approve holding statements, campus 911/life-safety fallbacks, and offline payroll verification procedures.</li>
        </ul>
      </section>

      <section class="step-panel" style="--step-accent:#166534; background:#F0FDF4;">
        <div class="step-head">
          <span class="step-title">Step 5. Publish Offline Binders, Practice &amp; Set Annual Review</span>
          <span class="step-time">Ongoing rhythm</span>
        </div>
        <ul class="check-list">
          <li><span class="chk"></span>Print your customized playbook, role cards, signed patch pre-authorization, and contact roster into physical <strong>offline binders</strong> (never rely solely on cloud storage during an outage).</li>
          <li><span class="chk"></span>Schedule one 60-minute blameless tabletop using the 5 built-in scenarios and the live <strong>Facilitator Console</strong>, then publish an After-Action Report within 10 business days.</li>
          <li><span class="chk"></span>Put a recurring calendar reminder to verify out-of-band phone numbers every 6 months and review all documents annually (or after staff turnover).</li>
        </ul>
      </section>

      <section class="meta-grid" aria-label="District progress tracker">
        <div class="meta-cell">
          <span class="meta-label">Your District Name</span>
          <span class="meta-line"></span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">First Document Owner</span>
          <span class="meta-line"></span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">First Tabletop Target Date</span>
          <span class="meta-line"></span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">Annual Review Date</span>
          <span class="meta-line"></span>
        </div>
      </section>
    </main>

    <footer class="card-footer">
      <span>Cybersecurity Tabletop and Incident Response Kit | Online quick start: start-here.html | AI optional: docs/using-with-ai-tools.html</span>
      <span>Content: CC BY 4.0 | Not legal advice</span>
    </footer>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "getting-started-checklist.html"), gettingStartedHtml, "utf8");
  generated.push("printables/getting-started-checklist.html");

  return generated;
}

/* ============================================================================
 * NAVIGATION, BREADCRUMBS, AND MARKDOWN -> HTML RENDERER
 * ========================================================================== */

function listMarkdownFiles() {
  const rootDocs = ["start-here.md", "README.md", "CUSTOMIZE.md", "CONTRIBUTING.md", "AGENTS.md", "CHANGELOG.md", "LICENSE-CONTENT.md"];
  const found = [];
  for (const name of rootDocs) {
    if (!fileExists(name)) {
      throw new Error(`Required Markdown file missing: ${name}`);
    }
    found.push(name);
  }

  function walk(dirRel) {
    const abs = path.join(ROOT, ...dirRel.split("/"));
    if (!fs.existsSync(abs)) return;
    const entries = fs.readdirSync(abs, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const childRel = `${dirRel}/${entry.name}`;
      if (entry.isDirectory()) {
        walk(childRel);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        found.push(childRel);
      }
    }
  }

  walk("docs");
  walk("templates");
  if (fileExists("tools/README.md")) {
    found.push("tools/README.md");
  }
  return found;
}

function buildNavGroups() {
  return [
    {
      title: "Start here",
      tone: "primary",
      items: [
        { label: "Home", href: "index.html" },
        { label: "Start here in 15 minutes", href: "start-here.html" },
        { label: "About this kit", href: "README.html" },
        { label: "Documentation hub", href: "docs/index.html" },
        { label: "Standards alignment", href: "docs/standards-alignment.html" },
        { label: "Customize this kit", href: "CUSTOMIZE.html" },
        { label: "Use with AI assistants", href: "docs/using-with-ai-tools.html" }
      ]
    },
    {
      title: "Incident response",
      tone: "alert",
      items: [
        { label: "Incident response playbook", href: "docs/incident-response-playbook.html" },
        { label: "Role cards", href: "docs/role-cards.html" },
        { label: "Multi-agency coordination", href: "docs/multi-agency-coordination.html" }
      ]
    },
    {
      title: "Tabletop exercises",
      tone: "accent",
      items: [
        { label: "Scenarios hub", href: "docs/scenarios/index.html" },
        { label: "Facilitator console (live timer)", href: "docs/scenarios/facilitator-console.html" },
        { label: "Facilitator guide", href: "docs/scenarios/facilitator-guide.html" },
        { label: "01: Phishing & account takeover", href: "docs/scenarios/01-phishing-account-takeover.html" },
        { label: "02: Districtwide ransomware", href: "docs/scenarios/02-districtwide-ransomware.html" },
        { label: "03: Vendor data breach", href: "docs/scenarios/03-vendor-data-breach.html" },
        { label: "04: Public server zero-day", href: "docs/scenarios/04-public-server-zero-day.html" },
        { label: "05: AI-accelerated intrusion", href: "docs/scenarios/05-ai-accelerated-intrusion.html" }
      ]
    },
    {
      title: "Templates & samples",
      tone: "secondary",
      items: [
        { label: "After-action report template", href: "templates/after-action-report.html" },
        { label: "Completed sample AAR (fictional)", href: "docs/sample-after-action-report.html" },
        { label: "Communications templates", href: "templates/comms-templates.html" },
        { label: "Emergency patch pre-authorization", href: "templates/emergency-patch-preauthorization.html" },
        { label: "Sources and attribution", href: "docs/sources.html" }
      ]
    },
    {
      title: "Project",
      tone: "neutral",
      items: [
        { label: "Contributing", href: "CONTRIBUTING.html" },
        { label: "Changelog", href: "CHANGELOG.html" },
        { label: "Content license", href: "LICENSE-CONTENT.html" }
      ]
    }
  ];
}

function buildPagerOrder() {
  return [
    { href: "start-here.html", label: "Start here in 15 minutes" },
    { href: "README.html", label: "About this kit" },
    { href: "docs/index.html", label: "Documentation hub" },
    { href: "docs/standards-alignment.html", label: "Standards alignment" },
    { href: "docs/incident-response-playbook.html", label: "Incident response playbook" },
    { href: "docs/role-cards.html", label: "Role cards" },
    { href: "docs/multi-agency-coordination.html", label: "Multi-agency coordination" },
    { href: "docs/scenarios/index.html", label: "Tabletop scenarios hub" },
    { href: "docs/scenarios/facilitator-guide.html", label: "Facilitator guide" },
    { href: "docs/scenarios/01-phishing-account-takeover.html", label: "Scenario 01: Phishing and account takeover" },
    { href: "docs/scenarios/02-districtwide-ransomware.html", label: "Scenario 02: Districtwide ransomware" },
    { href: "docs/scenarios/03-vendor-data-breach.html", label: "Scenario 03: Vendor data breach" },
    { href: "docs/scenarios/04-public-server-zero-day.html", label: "Scenario 04: Public server zero-day" },
    { href: "docs/scenarios/05-ai-accelerated-intrusion.html", label: "Scenario 05: AI-accelerated automated intrusion" },
    { href: "templates/after-action-report.html", label: "After-action report template" },
    { href: "docs/sample-after-action-report.html", label: "Completed sample AAR (Oak Ridge Public Schools)" },
    { href: "templates/comms-templates.html", label: "Communications templates" },
    { href: "templates/emergency-patch-preauthorization.html", label: "Emergency patch pre-authorization" },
    { href: "docs/using-with-ai-tools.html", label: "Use with AI assistants" },
    { href: "docs/sources.html", label: "Sources and attribution" },
    { href: "CUSTOMIZE.html", label: "Customize this kit" },
    { href: "CONTRIBUTING.html", label: "Contributing" },
    { href: "CHANGELOG.html", label: "Changelog" },
    { href: "LICENSE-CONTENT.html", label: "Content license" }
  ];
}

function findNavContext(navGroups, outHtmlPath) {
  for (const group of navGroups) {
    for (const item of group.items) {
      if (item.href === outHtmlPath) {
        const ctx = { groupTitle: group.title, tone: group.tone, itemLabel: item.label };
        if (outHtmlPath.startsWith("docs/scenarios/") && outHtmlPath !== "docs/scenarios/index.html") {
          ctx.parentHref = "docs/scenarios/index.html";
          ctx.parentLabel = "Tabletop exercises";
        }
        return ctx;
      }
    }
  }
  return { groupTitle: "Documentation", tone: "neutral", itemLabel: outHtmlPath };
}

function renderNavHtml(navGroups, currentHtmlPath) {
  const parts = [];
  for (const group of navGroups) {
    parts.push(`<div class="nav-group nav-group--${group.tone}">`);
    parts.push(`<h2 class="nav-group-title">${escapeHtml(group.title)}</h2>`);
    parts.push('<ul class="nav-list">');
    for (const item of group.items) {
      const href = relHref(currentHtmlPath, item.href);
      const current = item.href === currentHtmlPath ? ' aria-current="page"' : "";
      parts.push(`<li><a class="nav-link" href="${escapeAttr(href)}"${current}>${escapeHtml(item.label)}</a></li>`);
    }
    parts.push("</ul>");
    parts.push("</div>");
  }
  return parts.join("\n");
}

function renderJourneyBlock(mdRelPath, navCtx) {
  const journey = JOURNEY_MAP[mdRelPath];
  if (journey) {
    const activeSet = new Set(journey.steps);
    const activeLabels = journey.steps.map((n) => JOURNEY_STEPS[n - 1].label).join(", ");
    const ariaLabel = `${journey.pill}: NIST CSF 2.0 functions ${activeLabels}`;
    const pillClass =
      journey.tone === "primary" ? "step-pill" : `step-pill step-pill--${journey.tone}`;
    const barClass =
      journey.tone === "alert"
        ? "journey-bar journey-bar--alert"
        : journey.tone === "accent"
          ? "journey-bar journey-bar--accent"
          : "journey-bar";

    const segments = JOURNEY_STEPS.map((s) => {
      let cls = "journey-seg";
      if (activeSet.has(s.num)) cls += " is-current";
      return `<span class="${cls}" title="${escapeAttr(s.label)}"></span>`;
    }).join("");

    return `<div class="journey-header">
  <div class="journey-meta">
    <span class="${pillClass}">${escapeHtml(journey.pill)}</span>
    <span class="journey-step-label">CSF 2.0: ${escapeHtml(activeLabels)}</span>
  </div>
  <div class="${barClass}" role="img" aria-label="${escapeAttr(ariaLabel)}">${segments}</div>
</div>`;
  }

  const toneMap = {
    secondary: "step-pill step-pill--secondary",
    accent: "step-pill step-pill--accent",
    alert: "step-pill step-pill--alert",
    recovery: "step-pill step-pill--recovery"
  };
  const pillToneClass = toneMap[navCtx.tone] || "step-pill step-pill--neutral";

  return `<div class="journey-header">
  <div class="journey-meta">
    <span class="${pillToneClass}">${escapeHtml(navCtx.groupTitle)}</span>
  </div>
</div>`;
}

function renderBreadcrumbs(currentHtmlPath, navCtx, pageTitlePlain) {
  const homeHref = relHref(currentHtmlPath, "index.html");
  const crumbs = [`<li><a href="${escapeAttr(homeHref)}">Home</a></li>`];
  if (navCtx.parentHref && navCtx.parentHref !== currentHtmlPath) {
    const parentHref = relHref(currentHtmlPath, navCtx.parentHref);
    crumbs.push(`<li><a href="${escapeAttr(parentHref)}">${escapeHtml(navCtx.parentLabel)}</a></li>`);
  } else {
    crumbs.push(`<li><span>${escapeHtml(navCtx.groupTitle)}</span></li>`);
  }
  crumbs.push(`<li aria-current="page"><span>${escapeHtml(navCtx.itemLabel || pageTitlePlain)}</span></li>`);
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${crumbs.join("")}</ol></nav>`;
}

function renderPager(currentHtmlPath, pagerOrder) {
  const idx = pagerOrder.findIndex((p) => p.href === currentHtmlPath);
  if (idx === -1) return "";
  const prev = idx > 0 ? pagerOrder[idx - 1] : null;
  const next = idx < pagerOrder.length - 1 ? pagerOrder[idx + 1] : null;
  if (!prev && !next) return "";

  const prevHtml = prev
    ? `<a class="pager-link pager-link--prev" href="${escapeAttr(relHref(currentHtmlPath, prev.href))}"><span class="pager-dir">Previous</span><span class="pager-title">${escapeHtml(prev.label)}</span></a>`
    : "<div></div>";

  const nextHtml = next
    ? `<a class="pager-link pager-link--next" href="${escapeAttr(relHref(currentHtmlPath, next.href))}"><span class="pager-dir">Next</span><span class="pager-title">${escapeHtml(next.label)}</span></a>`
    : "<div></div>";

  return `<nav class="pager" aria-label="Page pagination">\n${prevHtml}\n${nextHtml}\n</nav>`;
}

function buildFriendlyPlainText(rawMd) {
  let text = String(rawMd || "")
    .replace(/\u2014/g, " - ")
    .replace(/\u2013/g, "-");
  // Remove Mermaid fenced blocks (the Diagram description below stays intact)
  text = text.replace(/```mermaid[\s\S]*?```/gi, "");
  // Strip backticks around placeholders
  text = text.replace(/`(\[[^\]]+\])`/g, "$1");
  text = text.replace(/`(\{\{[A-Z0-9_]+\}\})`/g, "$1");
  for (const [oldTok, newTok] of FRIENDLY_PLACEHOLDER_PAIRS) {
    text = text.split(oldTok).join(newTok);
  }
  text = text.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_m, tok) => `[Your ${tok.toLowerCase().replace(/_/g, " ")}]`);
  // Convert markdown links to clean plain text
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, url) => {
    const u = String(url || "").trim();
    if (/^https?:\/\//i.test(u)) {
      return `${label} (${u})`;
    }
    return label;
  });
  // Strip markdown emphasis/code formatting cleanly
  text = text
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^\s*[-*_]{3,}\s*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return text;
}

function renderDownloadActionBar(mdRelPath, currentHtmlPath, rawMd) {
  const core = CORE_DOWNLOAD_MAP[mdRelPath];
  if (core) {
    const docxRel = `downloads/word/${core.slug}.docx`;
    const pdfRel = `downloads/pdf/${core.slug}.pdf`;
    const docxHref = relHref(currentHtmlPath, docxRel);
    const pdfHref = relHref(currentHtmlPath, pdfRel);
    const plainText = buildFriendlyPlainText(rawMd);
    const badgeHtml = core.isDefault
      ? '<span class="download-bar-badge">Recommended first document</span>'
      : "";

    return `<section class="download-bar no-print" aria-label="Get an editable copy">
  <div class="download-bar-header">
    <h2 class="download-bar-title">Get an editable copy</h2>
    ${badgeHtml}
  </div>
  <p class="download-bar-note">No GitHub needed. Download an editable Microsoft Word file or clean PDF with plain-language blanks like [Your district name], or copy the plain text directly.</p>
  <div class="download-bar-actions">
    <a class="btn btn-primary" href="${escapeAttr(docxHref)}" download>Download Word (.docx)</a>
    <a class="btn btn-secondary" href="${escapeAttr(pdfHref)}">Download PDF</a>
    ${googleDocsCopyButton(core.slug)}
    <button type="button" class="btn btn-secondary" data-copy-template>Copy text</button>
  </div>
  <details class="gdocs-disclosure">
    <summary>Open in Google Docs</summary>
    <ol class="gdocs-steps">
      <li>Click <strong>Download Word (.docx)</strong> above.</li>
      <li>Upload the downloaded file to Google Drive.</li>
      <li>Right-click the file in Google Drive and choose <strong>Open with &gt; Google Docs</strong> to save your own editable copy.</li>
    </ol>
  </details>
  <template data-template-plain-text>${escapeHtml(plainText)}</template>
</section>`;
  }

  const sample = SAMPLE_DOWNLOAD_MAP[mdRelPath];
  if (sample) {
    return `<section class="download-bar download-bar--sample no-print" aria-label="Sample download and blank template">
  <div class="download-bar-header">
    <h2 class="download-bar-title">Fictional Example: Download or Grab the Blank Template</h2>
    <span class="download-bar-badge">Fictional District</span>
  </div>
  <p class="download-bar-note">Review this completed sample for Oak Ridge Public Schools, then download the blank After-Action Report template to build your own district's copy.</p>
  <div class="download-bar-actions">
    <a class="btn btn-accent" href="${escapeAttr(relHref(currentHtmlPath, sample.samplePdf))}">Download Sample PDF</a>
    <a class="btn btn-primary" href="${escapeAttr(relHref(currentHtmlPath, sample.blankWord))}" download>Download Blank Word Template (.docx)</a>
    <a class="btn btn-secondary" href="${escapeAttr(relHref(currentHtmlPath, sample.blankHtml))}">View Blank Template Online</a>
  </div>
</section>`;
  }

  return "";
}

function appendSiblingExcelLinks(html, currentHtmlPath) {
  // Append a sibling "Download Excel (.xlsx)" link next to any templates/*.csv link
  // that does not already have its downloads/excel/<slug>.xlsx link nearby.
  const csvLinkRe = /<a\s+href="([^"]*templates\/([a-z0-9-]+)\.csv)"[^>]*>[\s\S]*?<\/a>/gi;
  return html.replace(csvLinkRe, (match, _href, slug, offset, fullStr) => {
    if (!EXCEL_CSV_SLUGS.has(slug)) return match;
    const windowStart = Math.max(0, offset - 220);
    const windowEnd = Math.min(fullStr.length, offset + match.length + 220);
    const nearby = fullStr.slice(windowStart, windowEnd);
    if (nearby.includes(`downloads/excel/${slug}.xlsx`)) {
      return match;
    }
    const xlsxHref = relHref(currentHtmlPath, `downloads/excel/${slug}.xlsx`);
    return `${match} (<a href="${escapeAttr(xlsxHref)}">Download Excel .xlsx</a>)`;
  });
}

function renderPrintablePanel(mdRelPath, currentHtmlPath) {
  const entry = PRINTABLE_MAP[mdRelPath];
  if (!entry) return "";
  const items = Array.isArray(entry) ? entry : [entry];
  const panels = [];

  for (const info of items) {
    const pngRel = `printables/${info.base}.png`;
    const pdfRel = `printables/${info.base}.pdf`;
    const htmlRel = `printables/${info.base}.html`;
    const hasPng = fileExists(pngRel);
    const hasPdf = fileExists(pdfRel);
    const hasHtml = fileExists(htmlRel);
    if (!hasPng && !hasPdf && !hasHtml) continue;

    const thumb = hasPng
      ? `<a class="printable-card-thumb" href="${escapeAttr(relHref(currentHtmlPath, hasPdf ? pdfRel : htmlRel))}"><img src="${escapeAttr(relHref(currentHtmlPath, pngRel))}" alt="Preview of the print-ready ${escapeAttr(info.label)}" loading="lazy"></a>`
      : "";

    const actions = [];
    if (hasPdf) {
      actions.push(`<a class="btn btn-primary" href="${escapeAttr(relHref(currentHtmlPath, pdfRel))}">Download print-ready PDF</a>`);
    }
    if (hasHtml) {
      actions.push(`<a class="btn btn-secondary" href="${escapeAttr(relHref(currentHtmlPath, htmlRel))}">Open printable layout (HTML)</a>`);
    }

    panels.push(`<section class="printable-card-panel" aria-label="Print-ready ${escapeAttr(info.label)}">
  ${thumb}
  <div class="printable-card-info">
    <h2>Print-ready ${escapeHtml(info.label)}</h2>
    <p>${escapeHtml(info.summary)}</p>
    <div class="printable-card-actions">
      ${actions.join("\n      ")}
    </div>
  </div>
</section>`);
  }

  return panels.join("\n");
}

function renderPageToc(tocItems) {
  if (tocItems.length < 3) return "";
  const items = tocItems
    .map((item) => `<li><a class="page-toc-link" href="#${escapeAttr(item.id)}">${escapeHtml(item.text)}</a></li>`)
    .join("\n");
  return `<nav class="page-toc" aria-label="On this page">
  <h2 class="page-toc-title">On this page</h2>
  <ul class="page-toc-list">
    ${items}
  </ul>
</nav>`;
}

function classifyCallout(blockquoteInnerHtml) {
  const match = blockquoteInnerHtml.match(/^\s*<p>\s*<strong>([^<]+)<\/strong>/i);
  if (!match) return null;
  const lead = match[1].trim();
  if (/important|warning|caution|not legal advice|danger|alert|hard rule|severity|sev-1|critical|never upload|ransom|security warning/i.test(lead)) {
    return "callout-warning";
  }
  if (/attribution|copyright|independence|credit/i.test(lead)) {
    return "callout-attribution";
  }
  if (/^(?:note|summary|key|tip|why|reminder|facilitator|evidence|ground rules|inject)\b/i.test(lead)) {
    return "callout-note";
  }
  return null;
}

function transformTextNodes(html, transformer) {
  const skipTags = new Set(["code", "pre", "script", "style", "a"]);
  const tagRegex = /(<\/?[a-zA-Z][^>]*>|<!--[\s\S]*?-->)/g;
  const parts = html.split(tagRegex);
  let skipDepth = 0;

  for (let i = 0; i < parts.length; i++) {
    const token = parts[i];
    if (!token) continue;
    if (token.startsWith("<")) {
      const openMatch = token.match(/^<([a-zA-Z0-9-]+)(?:\s|>|\/)/);
      const closeMatch = token.match(/^<\/([a-zA-Z0-9-]+)\s*>/);
      if (openMatch && !token.endsWith("/>")) {
        if (skipTags.has(openMatch[1].toLowerCase())) skipDepth++;
      } else if (closeMatch) {
        if (skipTags.has(closeMatch[1].toLowerCase()) && skipDepth > 0) skipDepth--;
      }
    } else if (skipDepth === 0) {
      parts[i] = transformer(token);
    }
  }
  return parts.join("");
}

function highlightPlaceholders(html) {
  return transformTextNodes(html, (text) =>
    text.replace(/\{\{[A-Z0-9_]+\}\}/g, (match) => `<mark class="ph">${match}</mark>`)
  );
}

function attachDiagramCaptions(html) {
  return html.replace(
    /(<figure class="diagram">[\s\S]*?<\/div>\s*)<\/figure>\s*<p>\s*(?:<em>\s*\(?(Diagram description:[\s\S]*?)\)?\s*<\/em>|<strong>\s*(Diagram description:)\s*<\/strong>([\s\S]*?))\s*<\/p>/gi,
    (_m, figStart, emText, strongLabel, strongRest) => {
      const captionHtml = emText
        ? emText.replace(/^Diagram description:/i, "<strong>Diagram description:</strong>")
        : `<strong>${strongLabel}</strong>${strongRest}`;
      return `${figStart}<figcaption class="diagram-caption">${captionHtml}</figcaption>\n</figure>`;
    }
  );
}

function rewriteHref(href) {
  if (!href) return href;
  if (/^(?:https?:|mailto:|tel:|#)/i.test(href)) return href;
  const hashIdx = href.indexOf("#");
  const pathPart = hashIdx === -1 ? href : href.slice(0, hashIdx);
  const hashPart = hashIdx === -1 ? "" : href.slice(hashIdx);
  if (pathPart.endsWith(".md")) {
    return pathPart.slice(0, -3) + ".html" + hashPart;
  }
  return href;
}

function renderMermaidScripts(currentHtmlPath) {
  const mermaidSrc = relHref(currentHtmlPath, "assets/vendor/mermaid.min.js");
  return `<script src="${escapeAttr(mermaidSrc)}"></script>
<script>
if (window.mermaid) {
  window.mermaid.initialize({
    startOnLoad: true,
    securityLevel: "strict",
    theme: "base",
    themeVariables: {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      fontSize: "15px",
      primaryColor: "#EDF2F8",
      primaryTextColor: "#0F172A",
      primaryBorderColor: "#0B1F3A",
      secondaryColor: "#ECFEFF",
      secondaryTextColor: "#0F172A",
      secondaryBorderColor: "#0E7490",
      tertiaryColor: "#FFF7ED",
      tertiaryTextColor: "#0F172A",
      tertiaryBorderColor: "#C2410C",
      lineColor: "#475569",
      textColor: "#0F172A",
      mainBkg: "#FFFFFF",
      nodeBorder: "#0B1F3A",
      clusterBkg: "#F8FAFC",
      clusterBorder: "#CBD5E1",
      edgeLabelBackground: "#FFFFFF"
    },
    flowchart: { useMaxWidth: true }
  });
}
</script>`;
}

function convertMarkdownPage(mdRelPath, navGroups, pagerOrder) {
  const mdAbsPath = path.join(ROOT, ...mdRelPath.split("/"));
  const outHtmlPath = mdRelPath.replace(/\.md$/, ".html");
  const outAbsPath = path.join(ROOT, ...outHtmlPath.split("/"));
  const rawMd = fs.readFileSync(mdAbsPath, "utf8");

  const usedIds = new Map();
  const tocItems = [];
  let firstH1Html = null;
  let firstH1Text = null;
  let hasMermaid = false;

  function uniqueId(text) {
    const base = slugify(text);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  const marked = new Marked({ gfm: true, breaks: false });
  marked.use({
    renderer: {
      heading(text, level) {
        if (level === 1 && firstH1Html === null) {
          firstH1Html = text;
          firstH1Text = stripHtml(text);
          return "";
        }
        const effectiveLevel = level === 1 ? 2 : level;
        const plain = stripHtml(text);
        const id = uniqueId(plain);
        if (effectiveLevel === 2) {
          tocItems.push({ id, text: plain });
        }
        return `<h${effectiveLevel} id="${escapeAttr(id)}">${text}<a class="heading-anchor" href="#${escapeAttr(id)}" aria-label="Link to section: ${escapeAttr(plain)}">#</a></h${effectiveLevel}>\n`;
      },

      code(code, infostring, escaped) {
        const lang = (infostring || "").trim().split(/\s+/)[0]?.toLowerCase() || "";
        if (lang === "mermaid") {
          hasMermaid = true;
          const safe = escaped ? code : escapeHtml(code.replace(/\n$/, ""));
          return `<figure class="diagram">\n<div class="diagram-canvas">\n<pre class="mermaid">${safe}</pre>\n<noscript><p class="diagram-noscript">Interactive diagram requires JavaScript. See the diagram description below for a text version.</p></noscript>\n</div>\n</figure>\n`;
        }
        const safeCode = escaped ? code : escapeHtml(code.replace(/\n$/, "") + "\n");
        const cls = lang ? ` class="language-${escapeAttr(lang)}"` : "";
        if (mdRelPath === "docs/using-with-ai-tools.md" && (lang === "text" || lang === "")) {
          return `<div class="prompt-block">\n<div class="prompt-block-bar"><span class="prompt-block-label">Copy-paste prompt</span><button type="button" class="copy-btn" data-copy-prompt>Copy prompt</button></div>\n<pre><code${cls}>${safeCode}</code></pre>\n</div>\n`;
        }
        return `<pre><code${cls}>${safeCode}</code></pre>\n`;
      },

      blockquote(quote) {
        const calloutClass = classifyCallout(quote);
        if (calloutClass) {
          const icon = CALLOUT_ICONS[calloutClass] || CALLOUT_ICONS["callout-note"];
          return `<div class="callout ${calloutClass}">\n${icon}<div class="callout-body">\n${quote}</div>\n</div>\n`;
        }
        return `<blockquote>\n${quote}</blockquote>\n`;
      },

      checkbox() {
        return "";
      },

      listitem(text, task, checked) {
        if (task) {
          const boxClass = checked ? "task-box is-checked" : "task-box";
          const mark = checked ? "&#10003;" : "";
          const sr = checked ? "Checked: " : "Unchecked: ";
          return `<li class="task-list-item"><span class="${boxClass}" aria-hidden="true">${mark}</span><span class="sr-only">${sr}</span><span class="task-text">${text.trim()}</span></li>\n`;
        }
        return `<li>${text}</li>\n`;
      },

      list(body, ordered, start) {
        const tag = ordered ? "ol" : "ul";
        const startAttr = ordered && start !== 1 ? ` start="${start}"` : "";
        const cls = !ordered && body.includes('class="task-list-item"') ? ' class="task-list"' : "";
        return `<${tag}${cls}${startAttr}>\n${body}</${tag}>\n`;
      },

      table(header, body) {
        const tbody = body ? `<tbody>\n${body}</tbody>\n` : "";
        return `<div class="table-wrap" role="region" aria-label="Scrollable table" tabindex="0">\n<table>\n<thead>\n${header}</thead>\n${tbody}</table>\n</div>\n`;
      },

      tablecell(content, flags) {
        const align = flags.align ? ` style="text-align:${escapeAttr(flags.align)}"` : "";
        if (flags.header) {
          return `<th scope="col"${align}>${content}</th>\n`;
        }
        const empty = content.trim() === "";
        const cls = empty ? ' class="fill-cell"' : "";
        return `<td${cls}${align}>${empty ? "" : content}</td>\n`;
      },

      link(href, title, text) {
        const rewritten = rewriteHref(href || "");
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
        if (/^https?:\/\//i.test(rewritten)) {
          return `<a href="${escapeAttr(rewritten)}"${titleAttr} rel="noopener">${text}<span class="external-indicator" aria-hidden="true">&#8599;</span><span class="sr-only"> (opens external site)</span></a>`;
        }
        return `<a href="${escapeAttr(rewritten)}"${titleAttr}>${text}</a>`;
      },

      image(href, title, text) {
        const alt = text && text.trim() ? text.trim() : "Illustration";
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
        return `<img src="${escapeAttr(href || "")}" alt="${escapeAttr(alt)}"${titleAttr} loading="lazy">`;
      }
    }
  });

  let bodyHtml = marked.parse(rawMd);
  bodyHtml = appendGoogleDocsCopyLinks(bodyHtml, mdRelPath);
  bodyHtml = attachDiagramCaptions(bodyHtml);
  bodyHtml = highlightPlaceholders(bodyHtml);
  bodyHtml = appendSiblingExcelLinks(bodyHtml, outHtmlPath);
  bodyHtml = appendGoogleSheetsCopyLinks(bodyHtml, mdRelPath);

  const navCtx = findNavContext(navGroups, outHtmlPath);
  const pageTitlePlain = firstH1Text || navCtx.itemLabel || KIT_NAME;
  const pageTitleHtml = highlightPlaceholders(firstH1Html || escapeHtml(pageTitlePlain));

  const cssHref = relHref(outHtmlPath, "assets/css/site.css");
  const jsHref = relHref(outHtmlPath, "assets/js/site.js");
  const iconHref = relHref(outHtmlPath, "assets/kit-icon.svg");
  const homeHref = relHref(outHtmlPath, "index.html");
  const licenseHref = relHref(outHtmlPath, "LICENSE");
  const contentLicenseHref = relHref(outHtmlPath, "LICENSE-CONTENT.html");

  const navHtml = renderNavHtml(navGroups, outHtmlPath);
  const breadcrumbsHtml = renderBreadcrumbs(outHtmlPath, navCtx, pageTitlePlain);
  const journeyHtml = renderJourneyBlock(mdRelPath, navCtx);
  const downloadBarHtml = renderDownloadActionBar(mdRelPath, outHtmlPath, rawMd);
  const printablePanelHtml = renderPrintablePanel(mdRelPath, outHtmlPath);
  const pageTocHtml = renderPageToc(tocItems);
  const pagerHtml = renderPager(outHtmlPath, pagerOrder);
  const mermaidHtml = hasMermaid ? renderMermaidScripts(outHtmlPath) : "";
  const bodyClassAttr = WIDE_PAGES.has(mdRelPath) ? ' class="wide-page"' : "";

  const fullTitle = pageTitlePlain === KIT_NAME ? KIT_NAME : `${pageTitlePlain} | ${KIT_NAME}`;

  const docHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeAttr(`${pageTitlePlain} - ${KIT_NAME}`)}">
  <link rel="icon" href="${escapeAttr(iconHref)}" type="image/svg+xml">
  <link rel="stylesheet" href="${escapeAttr(cssHref)}">
</head>
<body${bodyClassAttr}>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="header-inner">
      <a class="site-brand" href="${escapeAttr(homeHref)}">
        <img class="site-brand-icon" src="${escapeAttr(iconHref)}" alt="Cybersecurity Tabletop and Incident Response Kit emblem" width="34" height="34">
        <span>${escapeHtml(KIT_NAME)}</span>
      </a>
      <nav class="header-nav" aria-label="Primary navigation">
        <a class="header-link header-link-primary" href="${escapeAttr(relHref(outHtmlPath, "start-here.html"))}">Start here (15 min)</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/incident-response-playbook.html"))}">Playbook</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/scenarios/index.html"))}">Scenarios</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/role-cards.html"))}">Role Cards</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/standards-alignment.html"))}">Standards</a>
        <a class="header-link" href="${escapeAttr(relHref(outHtmlPath, "docs/using-with-ai-tools.html"))}">AI Guide</a>
      </nav>
    </div>
  </header>

  <div class="mobile-nav-wrap">
    <details class="mobile-nav-details">
      <summary class="mobile-nav-summary">Browse kit navigation</summary>
      <div class="mobile-nav-body">
        <nav aria-label="Site navigation (mobile)">
${navHtml}
        </nav>
      </div>
    </details>
  </div>

  <div class="site-shell">
    <aside class="sidebar-desktop" aria-label="Kit sections">
      <nav aria-label="Site navigation">
${navHtml}
      </nav>
    </aside>

    <main id="main-content" class="main-column">
      <article class="doc-card">
        ${breadcrumbsHtml}
        <div class="page-header">
          ${journeyHtml}
          <h1 class="page-title">${pageTitleHtml}</h1>
        </div>
        ${downloadBarHtml}
        ${printablePanelHtml}
        ${pageTocHtml}
        <div class="doc-content">
${bodyHtml}
        </div>
        ${pagerHtml}
      </article>
    </main>
  </div>

  <footer class="site-footer">
    <div class="footer-inner">
      <p>Content: CC BY 4.0. Code: MIT.</p>
      <div class="footer-links">
        <a href="${escapeAttr(licenseHref)}">Code License (MIT)</a>
        <a href="${escapeAttr(contentLicenseHref)}">Content License (CC BY 4.0)</a>
      </div>
    </div>
  </footer>

  <script src="${escapeAttr(jsHref)}" defer></script>
  ${mermaidHtml}
</body>
</html>
`;

  fs.writeFileSync(outAbsPath, docHtml, "utf8");
  return { outHtmlPath, hasMermaid };
}

// Show readers the names of referenced pages while leaving source Markdown unchanged.
const READER_PAGE_NAMES = {
  "README.md": "Kit Overview",
  "CUSTOMIZE.md": "Customizing This Kit",
  "LICENSE-CONTENT.md": "Content License",
  "CONTRIBUTING.md": "Contributing",
  "AGENTS.md": "Agent Instructions",
  "CHANGELOG.md": "Changelog",
  "start-here.md": "Start Here",
  "docs/incident-response-playbook.md": "Incident Response Playbook",
  "docs/index.md": "Documentation Hub",
  "docs/multi-agency-coordination.md": "Multi-Agency Coordination Guide",
  "docs/role-cards.md": "Incident Response Role Cards",
  "docs/sample-after-action-report.md": "Sample After-Action Report",
  "docs/scenarios/01-phishing-account-takeover.md": "Phishing and Account Takeover Scenario",
  "docs/scenarios/02-districtwide-ransomware.md": "Districtwide Ransomware Scenario",
  "docs/scenarios/03-vendor-data-breach.md": "Vendor Data Breach Scenario",
  "docs/scenarios/04-public-server-zero-day.md": "Public Server Zero-Day Scenario",
  "docs/scenarios/05-ai-accelerated-intrusion.md": "AI-Accelerated Intrusion Scenario",
  "docs/scenarios/facilitator-guide.md": "Tabletop Exercise Facilitator Guide",
  "docs/scenarios/index.md": "Tabletop Exercise Scenarios",
  "docs/sources.md": "Sources and Attribution",
  "docs/standards-alignment.md": "Standards Alignment Crosswalk",
  "docs/using-with-ai-tools.md": "Using This Kit with AI Assistants",
  "templates/after-action-report.md": "After-Action Report",
  "templates/comms-templates.md": "Incident Communications Templates",
  "templates/emergency-patch-preauthorization.md": "Emergency Security Patching Pre-Authorization",
  "tools/README.md": "Site Build and Verification Tools"
};

function readerPageReference(ref, currentHtmlPath) {
  const clean = ref.replace(/^\.\//, "");
  let target = null;
  if (Object.prototype.hasOwnProperty.call(READER_PAGE_NAMES, clean)) {
    target = clean;
  } else {
    const relative = path.posix.normalize(path.posix.join(path.posix.dirname(currentHtmlPath), clean));
    if (Object.prototype.hasOwnProperty.call(READER_PAGE_NAMES, relative)) {
      target = relative;
    } else if (!clean.includes("/")) {
      const matches = Object.keys(READER_PAGE_NAMES).filter((p) => path.posix.basename(p) === clean);
      if (matches.length === 1) target = matches[0];
    }
  }
  if (!target) return null;
  return { title: READER_PAGE_NAMES[target], html: target.replace(/\.md$/, ".html") };
}

function renderReaderPageReferences(source, currentHtmlPath) {
  const tokens = source.match(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<pre\b[^>]*>[\s\S]*?<\/pre>|<template\b[^>]*>[\s\S]*?<\/template>|<a\b[^>]*>[\s\S]*?<\/a>|<code>[^<]*<\/code>|<[^>]+>|[^<]+/gi) || [];
  const filePattern = () => /(?<![\w./:@#-])((?:\.\.?\/)*(?:[\w-]+\/)*[\w-]+\.md)(?![\w/-]|\.\w)/g;

  const plainDocument = (text) => text
    .replace(/(?<![\w./:@#-])((?:\.\.?\/)*(?:[\w-]+\/)*[\w-]+\.md)(?![\w/-]|\.\w)( file\b)?/g,
      (whole, ref, suffix, offset, full) => {
        const page = readerPageReference(ref, currentHtmlPath);
        if (!page) return whole;
        const before = full.slice(0, offset);
        const article = /(?:\b(?:the|your|our|uploaded|both|each|this|that)\s+)$/i.test(before)
          ? ""
          : (offset === 0 || /(?:[.!?:]\s+|\n\s*(?:[-*]\s+|\d+\.\s+)?)$/.test(before) ? "The " : "the ");
        const noun = " document";
        let result = article + escapeHtml(page.title) + noun;
        if (article === "The " && !/(?:[.!?]\s+|\n\s*(?:[-*]\s+|\d+\.\s+)?)$/.test(before) && offset !== 0) {
          result = "the " + escapeHtml(page.title) + noun;
        }
        return result;
      });

  function articleFor(previous, next) {
    let prev = previous || "";
    if (/(?:\b(?:the|your|our|this|that|both|each|either|a|an|matching)|&#39;s|'s|\u2019s)\s*$/i.test(prev)) return "";
    if (!prev || /^</.test(prev)) {
      if (/^<(?:p|li|span|strong|em|div)\b/i.test(prev)) return "The ";
      return "";
    }
    if (/[.!?]\s+$/.test(prev)) return "The ";
    return "the ";
  }

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (/^<(?:script|style)\b/i.test(token)) {
      if (/^<script\b[^>]*type="text\/plain"/i.test(token)) {
        tokens[i] = token.replace(/^(<script\b[^>]*>)([\s\S]*)(<\/script>)$/i,
          (_m, a, body, z) => a + plainDocument(body) + z);
      }
      continue;
    }
    if (/^<pre\b/i.test(token)) {
      tokens[i] = token.split(/(<[^>]+>)/g).map((part) => part.startsWith("<") ? part : plainDocument(part)).join("");
      continue;
    }
    if (/^<template\b/i.test(token)) {
      tokens[i] = token.split(/(<[^>]+>)/g).map((part) => part.startsWith("<") ? part : plainDocument(part)).join("");
      continue;
    }

    const anchor = token.match(/^(<a\b[^>]*>)([^<]*)(<\/a>)$/i);
    const code = token.match(/^<code>([^<]*)<\/code>$/i);
    const isText = !token.startsWith("<");
    if (!anchor && !code && !isText) continue;

    const inner = anchor ? anchor[2] : code ? code[1] : token;
    const exact = (anchor || code) ? readerPageReference(inner, currentHtmlPath) : null;
    if ((anchor || code) && !exact) continue;
    if (anchor && !/\.md$/.test(inner)) continue;
    if (code && !/\.md$/.test(inner)) continue;

    const isUpload = currentHtmlPath === "docs/using-with-ai-tools.html" &&
      tokens.slice(Math.max(0, i - 5), i).join("").includes("<em>Upload:</em>") &&
      /^\s*from the AI Prompt Bundle/i.test(tokens[i + 1] || "");

    const replace = (whole, ref, offset, full) => {
      const page = readerPageReference(ref, currentHtmlPath);
      if (!page) return whole;
      const previous = offset > 0 ? full.slice(0, offset) : (tokens[i - 1] || "");
      if (isUpload) {
        return '<a href="' + escapeAttr(relHref(currentHtmlPath, page.html)) + '">' + escapeHtml(page.title) + "</a>";
      }
      let article = articleFor(previous, full.slice(offset + whole.length));
      const label = escapeHtml(page.title) + " page";
      let link;
      if (anchor) {
        link = anchor[1] + label + anchor[3];
      } else {
        link = '<a href="' + escapeAttr(relHref(currentHtmlPath, page.html)) + '">' + label + "</a>";
      }
      return article + link;
    };

    if (anchor || code) {
      tokens[i] = inner.replace(filePattern(), replace);
    } else {
      tokens[i] = token.replace(filePattern(), replace);
    }
  }
  return tokens.join("");
}

function renderAllReaderPageReferences() {
  const maintainerPages = new Set(["CHANGELOG.html", "CONTRIBUTING.html", "AGENTS.html", "tools/README.html"]);
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const abs = path.join(dir, entry.name);
      const rel = path.relative(ROOT, abs).split(path.sep).join("/");
      if (rel === "assets/vendor" || rel === "downloads") continue;
      if (entry.isDirectory()) visit(abs);
      else if (entry.isFile() && entry.name.endsWith(".html") && !maintainerPages.has(rel)) {
        const before = fs.readFileSync(abs, "utf8");
        const after = renderReaderPageReferences(before, rel);
        if (after !== before) fs.writeFileSync(abs, after, "utf8");
      }
    }
  }
  visit(ROOT);
}

function main() {
  const genPrint = generatePrintables();

  const mdFiles = listMarkdownFiles();
  const navGroups = buildNavGroups();
  const pagerOrder = buildPagerOrder();

  const results = [];
  for (const mdRelPath of mdFiles) {
    results.push(convertMarkdownPage(toPosix(mdRelPath), navGroups, pagerOrder));
  }

  renderAllReaderPageReferences();

  console.log(
    `Generated ${genPrint.length} printable HTML one-pagers and ${results.length} rendered site HTML pages.`
  );
}

try {
  main();
} catch (err) {
  console.error("Build failed:", err);
  process.exit(1);
}
