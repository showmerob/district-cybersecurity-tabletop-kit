# Documentation Hub

Welcome to the **Cybersecurity Tabletop and Incident Response Kit**, an open-source, district-neutral, and vendor-neutral toolkit for preparing K-12 leadership, IT, school buildings, and public-sector partners to respond calmly and effectively to cyber incidents.

This toolkit is a practical compilation of existing cybersecurity research, federal standards, and K-12 practitioner guidance, translated into repeatable school workflows. It sits alongside the **District AI Guidelines Kit**, the **District Technology Guidelines Kit**, and the **Edtech Vendor Evaluation Kit**, giving districts practical readiness materials built on NIST CSF 2.0, NIST SP 800-61 Rev. 3, NIST SP 800-84, NIST SP 800-63B-4, NIST SP 800-50 Rev. 1, CoSN CCRE, K12 SIX Essentials, CISA CTEP, UK NCSC reporting culture guidance, and FBI IC3 advisories.

> **Not legal advice:** Legal, privacy, breach notice, and law enforcement sections in this kit support district planning and training. Always confirm statutory obligations, cyber insurance requirements, and incident disclosures with your district's legal counsel.

## Why AI-Accelerated Attacks Compress the First Hour

Agentic AI frameworks such as ARTEX now let attackers automate reconnaissance, credential testing, and exploitation at machine speed, compressing the path from initial targeting to privileged access to minutes or under three hours, according to FBI and Microsoft reporting. These attacks mostly exploit familiar weaknesses, and their noisy automation can be detected earlier when logging and alerting are tuned. Practicing the first 15 to 60 minutes is how district teams prepare to respond at that pace. Start with the playbook's AI-accelerated intrusions guidance and [Scenario 05](scenarios/05-ai-accelerated-intrusion.md).

## Core Incident Response and Readiness Guides

| Guide | What It Provides | Companion Templates & Printables |
| :--- | :--- | :--- |
| **[Incident Response Playbook](incident-response-playbook.md)** | SEV-1 to SEV-4 severity matrix, first-hour checklist, Detect-to-Improve Mermaid workflow, evidence preservation and chain of custody, three Mermaid decision trees (incident determination, offline tradeoffs, calling outside help), legal review, and ransom demand handling. | [First-Hour One-Pager HTML](../printables/first-hour-incident-response.html) \| [PDF](../printables/first-hour-incident-response.pdf) \| [Incident Log CSV](../templates/incident-log.csv) |
| **[Role Cards](role-cards.md)** | Clear decision lanes, responsibilities, and first-60-minute checklists for seven district roles: CIO / IT Director, Cybersecurity Lead, Superintendent / Cabinet, Communications / PIO, Legal / Data Privacy Officer, Building Principals, and Finance / Operations. | [Role Cards Quick Sheet HTML](../printables/role-cards-quick-sheet.html) \| [PDF](../printables/role-cards-quick-sheet.pdf) \| [Contact Roster CSV](../templates/contact-roster.csv) |
| **[Tabletop Exercise Suite](scenarios/index.md)** | NIST SP 800-84 facilitator guide, the interactive **[60-Minute Tabletop Facilitator Console](scenarios/facilitator-console.html)**, plus five 60 to 90 minute scenarios (phishing and account takeover, districtwide ransomware, vendor data breach, public server zero-day, and AI-accelerated automated intrusion) with timed injects, role prompts, expected actions, and hotwash questions. | [Facilitator Console](scenarios/facilitator-console.html) \| [Facilitator Quick Reference HTML](../printables/facilitator-quick-reference.html) \| [PDF](../printables/facilitator-quick-reference.pdf) \| [Pre-Tabletop Audit HTML](../printables/pre-tabletop-contact-audit.html) \| [PDF](../printables/pre-tabletop-contact-audit.pdf) \| [After-Action Report](../templates/after-action-report.md) |
| **[Multi-Agency Coordination](multi-agency-coordination.md)** | How to build standing relationships before an incident and run joint tabletops with city/county IT, state CISO or IT agency, National Guard cyber units, MS-ISAC, CISA regional staff, FBI field offices and local law enforcement, and cyber insurers. | [Contact Roster CSV](../templates/contact-roster.csv) \| [Readiness Checklist CSV](../templates/tabletop-readiness-checklist.csv) |

## Standards, Templates, and Supporting Guides

| Resource | Purpose |
| :--- | :--- |
| **[Standards Alignment Crosswalk](standards-alignment.md)** | Maps every kit component to NIST CSF 2.0 functions and verified category IDs, NIST SP 800-61 Rev. 3, NIST SP 800-84, CoSN CCRE (including the three readiness roadmap stages), K12 SIX Essentials, and CISA CTEP, and explains how tabletop results serve as evidence for CoSN Cybersecurity Rubric (CR) ratings. |
| **[After-Action Report Template](../templates/after-action-report.md)** | Structured NIST SP 800-84 after-action report and improvement plan with CSF 2.0 mapping and CCRE evidence tracking. |
| **[Communications Templates](../templates/comms-templates.md)** | Ready-to-adapt holding statements and follow-up updates for staff, families, school board members, and news media with bracketed placeholders. |
| **[Using This Kit with AI Assistants](using-with-ai-tools.md)** | Strict security rules (never upload real logs, network details, credentials, or PII), setup instructions for district-approved AI assistants, and seven starter prompts grounded in this kit. |
| **[Sources and Attribution](sources.md)** | Complete list of verified NIST, CoSN CCRE, CISA, K12 SIX, MS-ISAC, and FBI IC3 references used in this kit, plus advisories on ARTEX and AI-assisted intrusions. |
| **[Customize This Kit](../CUSTOMIZE.md)** | Step-by-step instructions to replace placeholders, build your offline binder, set local severity thresholds, and schedule annual tabletops. |

## Quick Start by Role

- **CIO / IT Director or Cybersecurity Lead:** Start with the [Incident Response Playbook](incident-response-playbook.md), populate [templates/contact-roster.csv](../templates/contact-roster.csv), review [Standards Alignment](standards-alignment.md) alongside your CoSN CCRE Cybersecurity Rubric self-assessment, and schedule Scenario 01 or Scenario 04.
- **Superintendent or Cabinet Member:** Review your lane in [Role Cards](role-cards.md), confirm SEV-1 escalation and school-continuity authority in the [Incident Response Playbook](incident-response-playbook.md), and participate in Scenario 02 (Districtwide Ransomware) with Communications, Legal, and Finance.
- **Communications / PIO or Legal / Data Privacy Officer:** Bookmark [templates/comms-templates.md](../templates/comms-templates.md), review legal notification and ransom guardrails in the [Incident Response Playbook](incident-response-playbook.md), and run Scenario 03 (Vendor Data Breach).
- **Building Principal or Finance / Operations Lead:** Print the [Role Cards Quick Sheet PDF](../printables/role-cards-quick-sheet.pdf) for your offline emergency binder and confirm offline school-day, payroll, and facilities continuity checklists before your next tabletop.
- **Tabletop Facilitator or Regional Partner:** Read the [Facilitator Guide](scenarios/facilitator-guide.md), run the [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit PDF](../printables/pre-tabletop-contact-audit.pdf) before starting the clock, launch the interactive [60-Minute Tabletop Facilitator Console](scenarios/facilitator-console.html) to pace injects and capture after-action notes, print the [Facilitator Quick Reference PDF](../printables/facilitator-quick-reference.pdf), and check [Multi-Agency Coordination](multi-agency-coordination.md) when inviting city, county, state, or National Guard partners.
