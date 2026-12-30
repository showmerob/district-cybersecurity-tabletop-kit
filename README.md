# Cybersecurity Tabletop and Incident Response Kit

This kit compiles existing research and practitioner guidance into repeatable school processes.

An open-source, district-neutral, and vendor-neutral K-12 cybersecurity tabletop and incident response kit built for school districts. It brings together a practical **incident response playbook**, **five ready-to-run 60 to 90 minute tabletop exercise scenarios**, an interactive **60-Minute Tabletop Facilitator Console**, **eight district role cards** (including a pre-named isolation authority backup), a **multi-agency coordination guide**, an explicit **standards alignment crosswalk**, and **editable Word, PDF, Excel, and printable templates**.

This toolkit is a practical compilation of existing cybersecurity research, federal standards, and K-12 practitioner guidance, translated into repeatable school workflows. Every staff- and student-facing routine (including blameless phishing reporting, out-of-band callback verification, rapid credential containment, family crisis communication, and recurring tabletop drills) is grounded in verified public-sector guidance listed in [Sources and Attribution](docs/sources.md).

This kit sits alongside three sibling open-source kits for K-12 districts: the **District AI Guidelines Kit**, the **District Technology Guidelines Kit**, and the **Edtech Vendor Evaluation Kit**. For a companion view of state K-12 cybersecurity policy, see the [50-state K-12 research dashboard](https://showmerob.com/research/) (K-12 Cybersecurity Floor topic).

> **Not legal advice:** Legal, privacy, breach notification, and law enforcement sections in this kit are provided for district planning and tabletop training. Always confirm statutory reporting timelines, cyber insurance terms, student privacy obligations, and incident disclosures with your district's legal counsel.

## Start Here in 15 Minutes (No GitHub Needed)

District leaders, principals, and IT staff can use every core document in Microsoft Word, Google Docs, Excel, or PDF without a GitHub account:

- **[Start here in 15 minutes](start-here.md):** Guided 3-step no-GitHub path, needs-based quick picker, and Google Docs instructions.
- **[Download a free editable copy: Starter Word Kit (.zip)](downloads/district-cybersecurity-tabletop-kit-starter-word-kit.zip):** All 6 core templates formatted in Microsoft Word (`.docx`) with plain-language `[Your ...]` blanks.
- **Default first document:** [Incident Response Playbook (Word .docx)](downloads/word/incident-response-playbook.docx) | [Clean PDF](downloads/pdf/incident-response-playbook.pdf) | [View online](docs/incident-response-playbook.md)
- **See a finished example:** [Completed Sample After-Action Report for Oak Ridge Public Schools](docs/sample-after-action-report.md) ([Sample PDF](downloads/pdf/sample-after-action-report.pdf))
- **Print a one-page kickoff guide:** [Getting Started Checklist PDF](printables/getting-started-checklist.pdf) | [Printable HTML](printables/getting-started-checklist.html)

## Why AI-Accelerated Attacks Compress the First Hour

Attackers are now using agentic AI frameworks to automate intrusions. ARTEX, an open-source, multi-agent AI penetration-testing framework released on GitHub in July 2026, connects to external large language models to automate reconnaissance, vulnerability discovery, credential testing, and exploitation with limited human input. The original repository was removed in October 2026, but forks remain active. In November and December 2026, the FBI, Microsoft Threat Intelligence, CrowdStrike, Palo Alto Networks Unit 42, and the UK NCSC documented state-backed and criminal actors using ARTEX in real intrusions.

For K-12 defenders, the important point is that ARTEX generally exploits familiar weaknesses, such as internet-facing logins, web applications, compromised credentials, and unpatched or overlooked services, rather than novel zero-days, but at machine speed. The FBI reports some intrusions progressing from initial targeting to privileged access in under three hours, and Microsoft reports that ARTEX can advance from reconnaissance to persistent, privileged access in a matter of minutes, depending on the attacker's configuration and the target's defenses. Because automated multi-agent scans often trade stealth for speed, they can also be noisier and detectable earlier if logging and alerting are tuned.

That compressed timeline is why practicing the first 15 to 60 minutes matters. Districts that have rehearsed who verifies an alert, who can disable accounts or isolate systems, and who calls the insurer, MS-ISAC, and law enforcement can act in minutes instead of hours. [Scenario 05: AI-Accelerated Automated Intrusion (ARTEX-Style Attack)](docs/scenarios/05-ai-accelerated-intrusion.md) rehearses exactly that window, and the [Incident Response Playbook](docs/incident-response-playbook.md) includes focused guidance on AI-accelerated intrusions. See [Sources and Attribution](docs/sources.md) for the advisories.

## The Readiness and Response Flow

<img src="assets/incident-flow.svg" alt="Six-stage cybersecurity readiness and incident response flow built on NIST CSF 2.0 and NIST SP 800-61 Rev. 3. Phase A covers 1 Assess and Govern, 2 Protect and Rehearse, and 3 Detect and Triage. Phase B covers 4 Contain and Preserve, 5 Eradicate and Recover, and 6 Hotwash and Improve. The foundation bar lists NIST CSF 2.0, NIST SP 800-61 Rev. 3, NIST SP 800-84, CoSN CCRE, K12 SIX, and CISA CTEP.">

1. **Assess and govern ([docs/standards-alignment.md](docs/standards-alignment.md)):** Run a baseline self-assessment using the free CoSN Cybersecurity Rubric (CR) for Education, confirm incident roles and authorities, and build a standing multi-agency contact roster before an incident occurs.
2. **Protect and rehearse ([docs/scenarios/index.md](docs/scenarios/index.md)):** Practice high-impact K-12 scenarios in blameless 60 to 90 minute tabletop exercises aligned to NIST SP 800-84 so staff test real handoffs without pressure.
3. **Detect and triage ([docs/incident-response-playbook.md](docs/incident-response-playbook.md)):** Distinguish routine events from adverse events and confirmed cybersecurity incidents, assign SEV-1 to SEV-4 severity, and launch the first-hour checklist.
4. **Contain and preserve ([docs/role-cards.md](docs/role-cards.md)):** Isolate affected systems or accounts without destroying forensic evidence, maintain chain of custody, move to out-of-band communications, and escalate to your cyber insurer, legal counsel, MS-ISAC, CISA, and law enforcement as needed.
5. **Eradicate and recover ([docs/incident-response-playbook.md](docs/incident-response-playbook.md)):** Remove attacker persistence, restore from verified clean backups, sequence school and business services back online, and sustain clear updates for staff, families, and the board.
6. **Hotwash and improve ([templates/after-action-report.md](templates/after-action-report.md)):** Run a structured hotwash immediately after every tabletop or real incident, publish an after-action report and improvement plan, and store the resulting evidence to support CoSN CCRE Cybersecurity Rubric maturity ratings.

## What Is Inside

### Core Documents

| File | What It Provides | Editable Downloads |
| :--- | :--- | :--- |
| [start-here.md](start-here.md) | 15-minute no-GitHub onboarding guide, default first document, needs-based quick picker, and Google Docs steps. | [Starter Word Kit (.zip)](downloads/district-cybersecurity-tabletop-kit-starter-word-kit.zip) \| [Checklist PDF](printables/getting-started-checklist.pdf) |
| [docs/index.md](docs/index.md) | Documentation hub with quick-start paths by district role and readiness stage. | Online hub |
| [docs/standards-alignment.md](docs/standards-alignment.md) | Complete crosswalk mapping every kit component to NIST CSF 2.0 functions and verified category IDs, NIST SP 800-61 Rev. 3, NIST SP 800-84, CoSN CCRE (including the three readiness roadmap stages), K12 SIX Essentials, and CISA CTEP. | Online reference |
| [docs/incident-response-playbook.md](docs/incident-response-playbook.md) | SEV-1 to SEV-4 severity matrix, first-hour checklist, Detect-to-Improve Mermaid workflow, evidence preservation and chain of custody, three Mermaid decision trees (is this an incident, taking systems offline, calling outside help), legal notification review, and ransom demand handling. | [Word (.docx)](downloads/word/incident-response-playbook.docx) \| [PDF](downloads/pdf/incident-response-playbook.pdf) |
| [docs/role-cards.md](docs/role-cards.md) | Responsibilities, decision lanes, and first-60-minute checklists for CIO / IT Director, Cybersecurity Lead, Superintendent / Cabinet, Communications / PIO, Legal / Data Privacy Officer, Building Principals, Finance / Operations, and Pre-Named Isolation Authority (Designated Backup). | [Word (.docx)](downloads/word/role-cards.docx) \| [PDF](downloads/pdf/role-cards.pdf) |
| [docs/multi-agency-coordination.md](docs/multi-agency-coordination.md) | District-neutral guide to building standing pre-incident relationships and running joint tabletops with city and county IT, state CISO or state IT agencies, National Guard cyber units, MS-ISAC, CISA regional staff, FBI field offices and local law enforcement, and cyber insurance carriers. | [Word (.docx)](downloads/word/multi-agency-coordination.docx) \| [PDF](downloads/pdf/multi-agency-coordination.pdf) |
| [docs/sample-after-action-report.md](docs/sample-after-action-report.md) | Completed fictional example for Oak Ridge Public Schools showing a finished After-Action Report and Improvement Plan for a phishing/ransomware tabletop. | [Sample PDF](downloads/pdf/sample-after-action-report.pdf) |
| [docs/using-with-ai-tools.md](docs/using-with-ai-tools.md) | 5-minute Quick-Start Prompt Pack plus full setup guide for district-approved AI assistants, featuring strict security guardrails (never upload real incident logs, IPs, hostnames, network diagrams, credentials, or PII). | [AI Prompt Bundle (.zip)](downloads/district-cybersecurity-tabletop-kit-ai-prompt-bundle.zip) |
| [docs/sources.md](docs/sources.md) | Verified directory of every NIST, CoSN CCRE, CISA, K12 SIX, MS-ISAC, and FBI IC3 source cited in the kit, plus FBI, Microsoft, CrowdStrike, Palo Alto Networks Unit 42, and UK NCSC reporting on ARTEX and AI-assisted intrusions. Also links the [50-state K-12 research dashboard](https://showmerob.com/research/) as a companion reference for state K-12 cybersecurity policy (K-12 Cybersecurity Floor topic). | Online reference |

### Tabletop Exercise Suite (`docs/scenarios/`)

| Scenario or Guide | Focus and Timing |
| :--- | :--- |
| [docs/scenarios/index.md](docs/scenarios/index.md) | Scenario selector, annual drill cadence, and how to pair scenarios with the CCRE readiness cycle. |
| [docs/scenarios/facilitator-console.html](docs/scenarios/facilitator-console.html) | **Interactive 60-Minute Tabletop Facilitator Console:** Zero-dependency browser console with all five scenarios, live countdown timer, timed inject unlocks, milestone chime toggle, and local after-action notes with Print/PDF and Markdown export. |
| [docs/scenarios/facilitator-guide.md](docs/scenarios/facilitator-guide.md) | NIST SP 800-84 exercise planning, design, facilitator/note taker/evaluator roles, no-fault ground rules, timing, hotwash debrief, and after-action reporting. |
| [docs/scenarios/01-phishing-account-takeover.md](docs/scenarios/01-phishing-account-takeover.md) | **60 to 90 minutes:** Spoofed cloud-drive share invitation and lookalike domain lead to compromised staff and administrator accounts, malicious mailbox rules, and internal phishing. |
| [docs/scenarios/02-districtwide-ransomware.md](docs/scenarios/02-districtwide-ransomware.md) | **60 to 90 minutes:** Encryption discovered before school opens, payroll and student information system (SIS) impact, optional first-hour "Leader Is Unreachable" inject, ransom demand, and data leak threat. |
| [docs/scenarios/03-vendor-data-breach.md](docs/scenarios/03-vendor-data-breach.md) | **60 to 90 minutes:** A third-party edtech SaaS provider notifies the district that student personally identifiable information (PII) was exposed. |
| [docs/scenarios/04-public-server-zero-day.md](docs/scenarios/04-public-server-zero-day.md) | **60 to 90 minutes:** Actively exploited flaw in a public-facing district web server requiring emergency patching, threat hunting, and containment of possible compromise. |
| [docs/scenarios/05-ai-accelerated-intrusion.md](docs/scenarios/05-ai-accelerated-intrusion.md) | **60 to 90 minutes:** Noisy automated reconnaissance by an ARTEX-style agentic framework against internet-facing portals, rapid credential and web application exploitation, and a lateral movement and privileged access attempt within the same morning. |

### Templates, Spreadsheets, and Print-Ready One-Pagers

| Resource | Format(s) |
| :--- | :--- |
| Getting Started Checklist One-Pager | [Printable HTML](printables/getting-started-checklist.html) \| [PDF](printables/getting-started-checklist.pdf) |
| First-Hour Incident Response One-Pager | [Printable HTML](printables/first-hour-incident-response.html) \| [PDF](printables/first-hour-incident-response.pdf) |
| Facilitator Quick Reference One-Pager | [Printable HTML](printables/facilitator-quick-reference.html) \| [PDF](printables/facilitator-quick-reference.pdf) |
| 10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit | [Printable HTML](printables/pre-tabletop-contact-audit.html) \| [PDF](printables/pre-tabletop-contact-audit.pdf) |
| Role Cards Quick Sheet One-Pager | [Printable HTML](printables/role-cards-quick-sheet.html) \| [PDF](printables/role-cards-quick-sheet.pdf) |
| Emergency Security Patching Pre-Authorization | [Word (.docx)](downloads/word/emergency-patch-preauthorization.docx) \| [PDF](downloads/pdf/emergency-patch-preauthorization.pdf) \| [One-Pager PDF](printables/emergency-patch-preauthorization.pdf) \| [Web](templates/emergency-patch-preauthorization.md) |
| After-Action Report and Improvement Plan | [Word (.docx)](downloads/word/after-action-report.docx) \| [PDF](downloads/pdf/after-action-report.pdf) \| [Web](templates/after-action-report.md) \| [Completed Sample](docs/sample-after-action-report.md) |
| Communications Templates (Staff, Families, Board, Media) | [Word (.docx)](downloads/word/comms-templates.docx) \| [PDF](downloads/pdf/comms-templates.pdf) \| [Web](templates/comms-templates.md) |
| Internal and External Contact Roster | [Excel (.xlsx)](downloads/excel/contact-roster.xlsx) \| [CSV](templates/contact-roster.csv) |
| Incident Log | [Excel (.xlsx)](downloads/excel/incident-log.xlsx) \| [CSV](templates/incident-log.csv) |
| Pre-Tabletop Gap Log | [Excel (.xlsx)](downloads/excel/pre-tabletop-gap-log.xlsx) \| [CSV](templates/pre-tabletop-gap-log.csv) |
| Tabletop Readiness Checklist (CSF 2.0 mapped) | [Excel (.xlsx)](downloads/excel/tabletop-readiness-checklist.xlsx) \| [CSV](templates/tabletop-readiness-checklist.csv) |

## How to Customize for Your District

See [Start Here in 15 Minutes](start-here.md) for the fastest no-GitHub path, or [CUSTOMIZE.md](CUSTOMIZE.md) to replace `[Your district name]` blanks, populate your offline contact roster and cyber insurance hotline, tailor severity thresholds, and schedule your district's annual tabletop cadence.

### Optional: Using This Kit with AI Assistants

District teams can load clean kit files into a district-approved AI assistant to tailor scenarios to district size, adapt role cards, summarize anonymized hotwash notes into an after-action report, or draft communication templates. Start with the [Quick-Start Prompt Pack (5 Minutes)](docs/using-with-ai-tools.md#quick-start-prompt-pack-5-minutes) or download the [AI Prompt Bundle (.zip)](downloads/district-cybersecurity-tabletop-kit-ai-prompt-bundle.zip). Never upload real incident logs, IP addresses, hostnames, network diagrams, vulnerability scans, credentials, configurations, or student or staff PII to AI tools, and have district staff review all output.

## Advanced: For Technical Teams and GitHub Users

Most school districts only need the ready-to-edit Word, PDF, and Excel downloads above. Technical teams who want to host a customized copy of the full static website, edit Markdown sources in Git, or regenerate downloadable packages locally can run:

```bash
cd tools && npm install && cd ..
uv run --with python-docx --with openpyxl python3 tools/build_downloads.py
node tools/build-site.mjs
node tools/render-printables.mjs
node tools/check-site.mjs
```

See [tools/README.md](tools/README.md) and [CONTRIBUTING.md](CONTRIBUTING.md) for generator and contribution details.

## License Summary

This repository uses two open licenses:

- **Code, static site generator, stylesheets, and HTML (`index.html`, `404.html`, `assets/`, `tools/`):** MIT License. See [LICENSE](LICENSE).
- **Written documentation, playbook, scenarios, role cards, templates, and printables:** Creative Commons Attribution 4.0 International (CC BY 4.0). See [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
