# Changelog

All notable changes to the Cybersecurity Tabletop and Incident Response Kit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] - 2026-12-16

### Added
- Initial release of the open-source, district-neutral, and vendor-neutral **Cybersecurity Tabletop and Incident Response Kit**, sitting alongside the District AI Guidelines Kit, the District Technology Guidelines Kit, and the Edtech Vendor Evaluation Kit.
- **Standards Alignment Crosswalk (`docs/standards-alignment.md`):** Explicit mapping of every kit document, scenario, role card, template, and printable to NIST CSF 2.0 functions and verified category IDs, NIST SP 800-61 Rev. 3 (including the shift from the old four-phase lifecycle to CSF 2.0 functions), NIST SP 800-84, CoSN CCRE (Cybersecurity Rubric for Education and the three readiness roadmap stages: Build Your Foundation, Strengthen Your Team, Lead with Resilience), K12 SIX Essentials, and CISA CTEP.
- **Incident Response Playbook (`docs/incident-response-playbook.md`):** SEV-1 to SEV-4 severity matrix, first-hour checklist, Detect-to-Improve Mermaid workflow, evidence preservation and chain of custody guidance, three Mermaid decision trees (incident determination, taking systems offline, calling outside help), notification and legal review guidance, and ransom demand handling aligned to FBI and CISA guidance.
- **Tabletop Exercise Suite (`docs/scenarios/`):** Scenarios hub (`docs/scenarios/index.md`), NIST SP 800-84 facilitator guide (`docs/scenarios/facilitator-guide.md`), and four ready-to-run 60 to 90 minute scenarios with timed injects (`T+0` through `T+60` plus optional `T+75`), role prompts, expected actions, facilitator notes, and hotwash debrief questions:
  - `01-phishing-account-takeover.md`
  - `02-districtwide-ransomware.md`
  - `03-vendor-data-breach.md`
  - `04-public-server-zero-day.md`
- **Role Cards (`docs/role-cards.md`):** Responsibilities and first-60-minute checklists for CIO / IT Director, Cybersecurity Lead, Superintendent / Cabinet, Communications / PIO, Legal / Data Privacy Officer, Building Principals, and Finance / Operations.
- **Multi-Agency Coordination Guide (`docs/multi-agency-coordination.md`):** District-neutral guidance for building standing pre-incident relationships and running joint tabletops with city and county IT, state CISO or state IT agencies, National Guard cyber units, MS-ISAC, CISA regional staff, FBI field offices and local law enforcement, and cyber insurance carriers, including an information-sharing checklist, joint exercise planning timeline, and red-team partner onboarding guide.
- **Using This Kit with AI Assistants (`docs/using-with-ai-tools.md`):** Practical setup instructions, strict security and privacy warnings (never upload real incident logs, IP addresses, hostnames, network diagrams, vulnerability scans, credentials, configurations, or PII), mandatory human review rules, and seven kit-specific starter prompts.
- **Templates (`templates/`):** `incident-log.csv`, `after-action-report.md`, `tabletop-readiness-checklist.csv`, `comms-templates.md`, and `contact-roster.csv`.
- **Print-ready one-pagers (`printables/`):** `first-hour-incident-response`, `facilitator-quick-reference`, and `role-cards-quick-sheet` in HTML, US Letter PDF, and PNG formats.
- **Supporting files and static site tooling:** `README.md`, `CUSTOMIZE.md`, `CONTRIBUTING.md`, `LICENSE` (MIT), `LICENSE-CONTENT.md` (CC BY 4.0), `index.html`, `404.html`, `docs/index.md`, `docs/sources.md`, bespoke `assets/kit-icon.svg` and `assets/incident-flow.svg`, and `tools/` (`build-site.mjs`, `render-printables.mjs`, `check-site.mjs`).
