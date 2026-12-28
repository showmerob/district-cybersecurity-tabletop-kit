# Changelog

All notable changes to the Cybersecurity Tabletop and Incident Response Kit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.4.0] - 2026-12-28

### Added
- **Optional first-hour "Leader Is Unreachable" inject (`docs/scenarios/02-districtwide-ransomware.md`):** Added a `T+15` variant inject testing whether a pre-named backup holds written authority to isolate systems when the Superintendent or CIO / IT Director cannot be reached after attempting the out-of-band contact list, plus a reusable facilitator note in `docs/scenarios/facilitator-guide.md` explaining how to drop this twist into any scenario.
- **Role Card 8: Pre-Named Isolation Authority (Designated Backup) (`docs/role-cards.md`, `printables/role-cards-quick-sheet.html`):** Added an eighth role card with named primary and backup write-in fields, unreachable trigger window, surgical vs. broad isolation scope, life-safety check requirement per Decision Tree 2, `templates/incident-log.csv` documentation duty, and leadership notification duty, cross-linked both ways with `printables/pre-tabletop-contact-audit.html`.
- **One-Page Emergency Security Patching Pre-Authorization (`printables/emergency-patch-preauthorization.html`, `.pdf`, `.png`, and `templates/emergency-patch-preauthorization.md`):** New single-page US Letter template signed ahead of time by the Superintendent, IT leadership, and designated backup, authorizing urgent security updates and necessary brief service interruptions outside normal maintenance windows with life-safety and essential services coordination, communication expectations, a 24-hour patch log, and annual review cadence. Grounded in CoSN's December 2026 brief, *When Cybersecurity Maintenance Takes Priority Over Scheduled Maintenance: What District Leaders Need to Know*.
- **CoSN December 2026 brief and Nebraska LB937 (2026) policy reference (`docs/sources.md`, `docs/standards-alignment.md`):** Added CoSN's December 2026 emergency maintenance brief under the CoSN section of `docs/sources.md`, added Nebraska LB937 (2026) under a new `State Policy Examples` subsection near the 50-state K-12 research dashboard reference, and added a brief state policy example mention in `docs/standards-alignment.md`.

### Changed
- Registered `emergency-patch-preauthorization` in `tools/build-site.mjs` (`generatePrintables()`, `PRINTABLE_MAP`, `JOURNEY_MAP`, site navigation, and pager order) and expanded `printables/role-cards-quick-sheet.html` cleanly to all eight district role cards on one US Letter page.
- Linked the Emergency Patch Pre-Authorization template and Pre-Named Isolation Authority across `docs/incident-response-playbook.md`, `docs/scenarios/facilitator-guide.md`, `docs/scenarios/04-public-server-zero-day.md`, `docs/scenarios/index.md`, `docs/scenarios/facilitator-console.html`, `docs/standards-alignment.md`, `docs/index.md`, `README.md`, `index.html`, `CUSTOMIZE.md`, and `tools/README.md`.

## [0.3.0] - 2026-12-25

### Added
- **10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit (`printables/pre-tabletop-contact-audit.html`, `.pdf`, `.png`):** New single-page US Letter fill-in printable covering an Out-of-Band Contact List Freshness Check (cell numbers, backup emails, escalation order, and offline/printed copy check across leadership, facilities/safety, cyber insurance, CISA, MS-ISAC, K12 SIX, and local law enforcement), a First-Hour Decision & Family-Communication Ownership Check (network isolation, 60-minute holding statement approval, backup family-notification channel, media updates, and board updates with named backups), and a Post-Audit Gap Log requiring a fix owner and 7-day due date for every gap.
- **Facilitator prep subsection (`docs/scenarios/facilitator-guide.md`):** Added `10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit` under Phase 1 explaining why stale contacts and unclear family-communication ownership stall exercises, when to run the audit (Week -1 prep and the 10 minutes before the exercise clock starts), and adding the audit card to the printed packets checklist.
- **Pre-Tabletop Gap Log template (`templates/pre-tabletop-gap-log.csv`):** Optional spreadsheet companion for tracking pre-tabletop contact, role, and offline-copy gaps with 7-day fix owners.

### Changed
- Registered `pre-tabletop-contact-audit` in `tools/build-site.mjs` (`generatePrintables()` and `PRINTABLE_MAP` array support) so `docs/scenarios/facilitator-guide.html` renders both facilitator printable callouts.
- Linked the new pre-tabletop audit card and gap log across `README.md`, `index.html`, `docs/index.md`, `docs/scenarios/index.md`, `docs/scenarios/facilitator-console.html`, `docs/standards-alignment.md`, `printables/facilitator-quick-reference.html`, and `tools/README.md`.

## [0.2.0] - 2026-12-19

### Added
- **Scenario 05: AI-Accelerated Automated Intrusion (ARTEX-Style Attack) (`docs/scenarios/05-ai-accelerated-intrusion.md`):** New ready-to-run 60 to 90 minute tabletop with timed injects from noisy automated reconnaissance against internet-facing portals (`T+0`) through rapid credential and web application exploitation (`T+15`), lateral movement and a privileged access attempt (`T+30`), containment, vendor and law enforcement escalation, and communications (`T+45`), recovery and hardening (`T+60`), and an optional regional `T+75` inject, plus role prompts, expected actions, facilitator notes, and hotwash questions.
- **"Why AI-Accelerated Attacks Compress the First Hour" sections** in `README.md` and `docs/index.md`, explaining how agentic frameworks such as ARTEX compress intrusion timelines and why practicing the first 15 to 60 minutes matters.
- **AI-Accelerated and Agentic Intrusions subsection** in `docs/incident-response-playbook.md` covering hardening internet-facing logins and MFA, reducing exposed services, least privilege, detecting high-velocity automated reconnaissance, after-hours escalation, and compressing containment decisions in the first 15 to 60 minutes.
- **ARTEX and AI-assisted intrusion sources** in `docs/sources.md`: FBI FLASH (November 13, 2026), Microsoft Threat Intelligence (November 25, 2026), CrowdStrike (December 10, 2026), Palo Alto Networks Unit 42 (November 11 and December 15, 2026), and UK NCSC (November 24, 2026).
- Scenario 05 row in the standards alignment crosswalk (`docs/standards-alignment.md`), a Scenario 05 note in the facilitator guide, and an optional emerging threat refresher slot in the scenarios hub cadence.

### Changed
- Scenario counts updated from four to five across `README.md`, `docs/index.md`, `docs/scenarios/index.md`, `docs/using-with-ai-tools.md`, `docs/standards-alignment.md`, `index.html`, and `tools/README.md`.
- Site navigation, pager order, and journey pill in `tools/build-site.mjs` now include Scenario 05, and `tools/check-site.mjs` now verifies five numbered scenarios.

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
