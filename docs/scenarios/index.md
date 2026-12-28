# Tabletop Exercise Scenarios

This suite provides five ready-to-run **60 to 90 minute** K-12 cybersecurity tabletop exercises grounded in **NIST SP 800-84**, **NIST CSF 2.0**, **NIST SP 800-61 Rev. 3**, and real threat patterns affecting school districts.

Each scenario includes CSF 2.0 objectives, a participant roster by role, setup instructions, five core timed injects (`T+0`, `T+15`, `T+30`, `T+45`, `T+60`) plus an optional `T+75` inject for 90-minute sessions, role-specific discussion prompts, expected actions, facilitator notes, and hotwash debrief questions.

## Start with the Facilitator Guide and Interactive Console

Before running your first exercise, read the **[Facilitator Guide](facilitator-guide.md)**, run the **[10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit](../../printables/pre-tabletop-contact-audit.pdf)** to confirm out-of-band contacts and first-hour ownership before starting the clock, and print the **[Facilitator Quick Reference One-Pager](../../printables/facilitator-quick-reference.pdf)**. During the session, launch the zero-dependency **[60-Minute Tabletop Facilitator Console](facilitator-console.html)** to run the live countdown timer, unlock timed injects for any of the five scenarios, and capture after-action notes locally with one-click Print/PDF and Markdown export.

Together, these tools cover pre-exercise planning, facilitator/note taker/evaluator roles, no-fault ground rules, pacing, and turning hotwash notes into documented evidence for your **CoSN CCRE Cybersecurity Rubric (CR)** self-assessment.

## Scenario Selector

| # | Scenario | Threat Pattern Tested | Primary CSF 2.0 Functions | Best Audience |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **[Phishing and Account Takeover](01-phishing-account-takeover.md)** | Spoofed cloud-drive share invitation and lookalike domain compromise staff and admin accounts, malicious mailbox rules, and internal phishing. | `PR` (`PR.AA`, `PR.AT`), `DE` (`DE.CM`, `DE.AE`), `RS` (`RS.MA`, `RS.AN`, `RS.MI`, `RS.CO`), `ID` (`ID.IM`) | IT, Cybersecurity, Help Desk, Communications, Legal/Privacy, HR/Payroll |
| **02** | **[Districtwide Ransomware](02-districtwide-ransomware.md)** | Encryption discovered before school opens, payroll and student information system (SIS) impact, optional first-hour "Leader Is Unreachable" inject, ransom demand, and data leak threat. | `GV` (`GV.RR`), `PR` (`PR.IR`), `DE` (`DE.AE`), `RS` (`RS.MA`, `RS.MI`, `RS.CO`), `RC` (`RC.RP`, `RC.CO`), `ID` (`ID.IM`) | Full Cabinet, CIO, Cyber Lead, Legal, PIO, Finance/Ops, Principals, Pre-Named Isolation Backup, External Partners |
| **03** | **[Vendor Data Breach](03-vendor-data-breach.md)** | Third-party edtech SaaS provider notifies `[District name]` that student PII was exposed. | `GV` (`GV.OC`, `GV.SC`), `ID` (`ID.AM`, `ID.RA`, `ID.IM`), `RS` (`RS.AN`, `RS.CO`) | Legal/Data Privacy, CIO, Cyber Lead, PIO, Superintendent, Instructional/Procurement |
| **04** | **[Public Server Zero-Day](04-public-server-zero-day.md)** | Actively exploited flaw in a public-facing district web server requiring emergency patching, threat hunting, and containment of possible compromise. | `ID` (`ID.AM`, `ID.RA`, `ID.IM`), `PR` (`PR.PS`), `DE` (`DE.CM`, `DE.AE`), `RS` (`RS.AN`, `RS.MI`), `RC` (`RC.RP`) | CIO, Cyber Lead, Systems/Network Admins, Webmaster/PIO, Legal, City/State IT Partners |
| **05** | **[AI-Accelerated Automated Intrusion (ARTEX-Style Attack)](05-ai-accelerated-intrusion.md)** | Noisy automated reconnaissance by an ARTEX-style agentic framework against internet-facing portals, rapid credential and web application exploitation, and lateral movement with a privileged access attempt within the same morning. | `ID` (`ID.AM`, `ID.IM`), `PR` (`PR.AA`, `PR.PS`), `DE` (`DE.CM`, `DE.AE`), `RS` (`RS.MA`, `RS.AN`, `RS.MI`, `RS.CO`), `RC` (`RC.CO`) | CIO, Cyber Lead, Identity/Systems/Network Admins, Help Desk, PIO, Legal, Superintendent, Hosted Vendors and External Partners |

## Recommended Annual Cadence (Kit Default, Set Locally)

Research and federal training guidance emphasize that recurring, role-based practice builds durable procedural memory and keeps teams prepared across staff turnover, whereas one-off annual compliance briefings fade quickly ([NIST SP 800-50 Rev. 1](https://csrc.nist.gov/pubs/sp/800/50/r1/final), [NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final), and [CISA Tabletop Exercise Packages](https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages)). Running short, quarterly 60-minute tabletops distributes preparation across the school year without overwhelming leadership calendars.

- **Quarter 1 (Fall, Back-to-School):** Run **Scenario 01 (Phishing and Account Takeover)** with IT, Security, Communications, and Finance to sharpen identity containment and staff alerting early in the school year.
- **Quarter 2 (Winter, Cabinet Focus):** Run **Scenario 02 (Districtwide Ransomware)** with the Superintendent, Cabinet, Principals, Legal, and Finance to practice school-day continuity, offline operations, and cyber insurer engagement.
- **Quarter 3 (Spring, Privacy and Vendor Focus):** Run **Scenario 03 (Vendor Data Breach)** with Legal, Data Privacy, IT, and Communications to validate your DPA inventory, vendor notification flow, and family communications.
- **Quarter 4 (Late Spring or Summer, Technical or Joint Drill):** Run **Scenario 04 (Public Server Zero-Day)** with IT and invited city, county, state, or National Guard partners (see [Multi-Agency Coordination](../multi-agency-coordination.md)).
- **Any Quarter (Emerging Threat Refresher, Kit Default, Set Locally):** Run **Scenario 05 (AI-Accelerated Automated Intrusion)** as a mid-cycle refresher with IT, Identity, Help Desk, Communications, and Legal to test detection of automated reconnaissance, MFA coverage, and pre-authorized containment in the first 15 to 60 minutes. It pairs well as a faster-paced follow-up to Scenario 01 or Scenario 04.

## Companion Exercise Templates

- [Incident Log CSV](../../templates/incident-log.csv)
- [Tabletop Readiness Checklist CSV](../../templates/tabletop-readiness-checklist.csv)
- [After-Action Report and Improvement Plan](../../templates/after-action-report.md)
- [Communications Templates](../../templates/comms-templates.md)
- [Contact Roster CSV](../../templates/contact-roster.csv)
- [Pre-Tabletop Gap Log CSV](../../templates/pre-tabletop-gap-log.csv)
- [Emergency Patch Pre-Authorization Template](../../templates/emergency-patch-preauthorization.md) | [Printable PDF](../../printables/emergency-patch-preauthorization.pdf)
