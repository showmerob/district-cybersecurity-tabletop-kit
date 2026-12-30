# Completed Sample: After-Action Report (Oak Ridge Public Schools)

> **Completed Sample (Fictional District):** This is a filled-in example for **Oak Ridge Public Schools** showing what a finished After-Action Report and Improvement Plan looks like after a fictional phishing and ransomware tabletop exercise. Do not adopt it as-is; use the blank editable [After-Action Report Template](../templates/after-action-report.md) ([Download Word .docx](../downloads/word/after-action-report.docx) | [Download PDF](../downloads/pdf/after-action-report.pdf)) for your district.

> **Blameless reporting rule:** Document system, process, playbook, tooling, and communication gaps, never personal blame, following [NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final) and [UK NCSC Phishing Guidance](https://www.ncsc.gov.uk/guidance/phishing) on psychological safety and learning culture. Keep real IP addresses, hostnames, credentials, and student or staff PII out of general-circulation copies.

## 1. Exercise or Incident Overview

| Field | Entry |
| :--- | :--- |
| **District** | Oak Ridge Public Schools (Fictional K-12 District, 4,200 students, 7 schools) |
| **Event Type** | [x] Tabletop Exercise (Internal Cabinet, IT, and Building Leadership) |
| **Scenario / Incident Title** | Combined Phishing Account Takeover Leading to Early-Morning Ransomware (Adapted from Scenarios 01 and 02) |
| **Date and Duration** | 2026-10-15, 90 minutes (08:30 to 10:00 local time) |
| **Facilitator / Incident Commander** | Alex Morgan, Director of Technology (Facilitator: Samira Brooks, Regional ESC Partner) |
| **Note Taker (Scribe)** | Devon Morales, Systems Administrator |
| **Evaluator(s)** | Jordan Vance, County IT Security Liaison (Guest Evaluator) |
| **Date AAR Published (Target: within 10 business days)** | 2026-10-23 (6 business days post-exercise) |
| **Information Handling Marking (TLP)** | TLP:AMBER - Internal District Leadership Only |

## 2. Participating Roles and Agencies

- **Internal District Roles:** Superintendent (Dr. Jordan Taylor), Director of Technology / CIO (Alex Morgan), Information Security Lead (Casey Patel), Communications Director / PIO (Taylor Chen), District Legal Counsel (Morgan Ellis, Esq.), Elementary Principal Liaison (Principal Riley Foster), High School Principal Liaison (Principal Avery Brooks), Finance and Operations Director (Jamie Lin), Incident Scribe (Devon Morales).
- **External Partners (if joint exercise):** County IT Security Liaison (neutral Evaluator only).
- **Roles Absent or Represented by Backup:** Facilities and Transportation Supervisor was out on medical leave; Finance and Operations Director covered facilities questions, which exposed a gap in campus-by-campus 911 phone dependency documentation.

## 3. Executive Summary

On October 15, 2026, Oak Ridge Public Schools conducted a 90-minute leadership tabletop exercise simulating a spoofed payroll-calendar phishing email that compromised a business-office account and progressed into ransomware encryption on a shared file server at 06:20 AM before buses rolled. The leadership team worked calmly together, escalated cleanly to SEV-1 within 14 minutes, protected school opening decisions with student safety first, and consistently avoided blaming the fictional staff member who clicked the phishing link. Two standout strengths were rapid executive alignment on the holding statement review workflow (CIO, Legal, and Superintendent) and verified immutable backups for the Student Information System (SIS) and payroll exports. Three high-priority gaps surfaced and now have named owners and 30 to 90 day target dates: (1) the cyber insurance 24/7 breach hotline and panel firm list were stored only inside district email rather than offline binders, (2) no written backup isolation authority was named in case the Director of Technology and Superintendent were both unreachable, and (3) three older elementary schools lacked a verified analog 911 phone test card if district VoIP went offline.

## 4. Objectives and CSF 2.0 Capability Assessment

Ratings follow CoSN's evidence standard (**"only mark levels supported by evidence"**):

| # | Objective Tested | NIST CSF 2.0 Category | CoSN CCRE Roadmap Stage | Rating (Demonstrated / Partial / Gap) | Key Evidence Observed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Verify suspicious login and encryption alerts from a second source, declare SEV-1, and open the incident log within 15 minutes | `DE.AE`, `RS.MA` | Stage 3: Lead with Resilience | **Demonstrated** | Security Lead cross-checked EDR alerts against IdP sign-in logs; Scribe opened `incident-log.csv` at T+11 min and recorded SEV-1 declaration at T+14 min. |
| 2 | Contain compromised accounts and isolate affected server VLANs without wiping volatile evidence or risking offline backups | `RS.MI`, `PR.AA` | Stage 2: Strengthen Your Team | **Partially Demonstrated** | Team correctly revoked SSO sessions and avoided rebooting infected servers, but hesitated 9 minutes on whether a backup engineer could isolate the core switch while the CIO was simulated unreachable. |
| 3 | Activate out-of-band command bridge, notify cyber insurer first, and align holding statement across CIO, Legal, and Superintendent | `RS.CO`, `GV.RR` | Stage 3: Lead with Resilience | **Partially Demonstrated** | Out-of-band SMS group worked immediately and Legal/PIO drafted a clean holding statement within 22 minutes, but nobody had the cyber insurance 24/7 hotline or policy number printed offline. |
| 4 | Confirm campus life-safety dependencies (911 phones, doors, PA) before broad network disconnect and verify clean restore order | `RC.RP`, `PR.IR` | Stage 3: Lead with Resilience | **Gap Identified** | Principals knew paper attendance procedures, but neither IT nor Operations had a current campus-by-campus sheet confirming which elementary buildings rely on network VoIP vs. analog lines for 911 calling. |
| 5 | Conduct a blameless hotwash and assign dated 30/60/90-day improvement owners for CCRE evidence | `ID.IM` | Stage 1: Build Your Foundation | **Demonstrated** | All 9 participants completed the 15-minute hotwash constructively; 4 corrective actions were assigned owners and dates before adjourning. |

## 5. Key Strengths to Sustain

1. **Calm, Blameless First-Hour Reporting Culture (`DE.AE`, `PR.AT`):** Every leader reinforced thanking staff who report suspicious clicks promptly, preventing hesitation when the T+15 inject revealed a second employee had opened the spoofed document.
2. **Disciplined Single-Voice Holding Statement Workflow (`RS.CO`, `RC.CO`):** Communications / PIO adapted the kit's Family Holding Statement in 18 minutes, routed it cleanly to CIO and Legal Counsel, avoided calling the event a "confirmed data breach" prior to forensics, and committed to a clear 10:30 AM next update via the backup SMS provider.
3. **Immutable Cloud and Offline Backup Architecture for SIS and Payroll (`PR.IR`):** IT confirmed that SIS and payroll backups are stored in an immutable vault protected by separate non-federated credentials and were last test-restored in August 2026.

## 6. Areas for Improvement (Observed Gaps)

1. **Cyber Insurance Hotline and External Partner Roster Not Stored Offline (`GV.RR`, `RS.CO`):**
   - **Observation:** During the T+30 inject when district email and cloud drives were simulated offline, Finance and Legal realized the cyber insurance policy number, 24/7 breach hotline, and MS-ISAC member ID were saved only in a shared cloud folder.
   - **Operational Impact:** Searching for carrier details during a real SEV-1 ransomware event could delay panel breach counsel and IR firm activation by hours and risk violating policy notice clauses.
   - **Recommendation:** Complete `contact-roster.xlsx`, print physical copies for all 8 incident roles, and place sealed offline binders in the Superintendent's office, IT office, and each leader's go-bag within 14 days.
2. **No Written Pre-Named Isolation Authority Backup (`GV.RR`, `RS.MI`):**
   - **Observation:** When the T+30 complication simulated the Superintendent and CIO traveling without cell service, the Information Security Lead paused for 9 minutes unsure whether written authority existed to disconnect the core district internet uplink during active encryption.
   - **Operational Impact:** A 9 to 30 minute hesitation during ransomware encryption or AI-accelerated lateral movement allows attackers to encrypt far more servers and workstations.
   - **Recommendation:** Complete Role Card 8 (Pre-Named Isolation Authority) and sign the Emergency Patch Pre-Authorization form ahead of time so the Information Security Lead and Senior Network Engineer hold clear written backup authority.
3. **Incomplete Campus Life-Safety Dependency Sheet for VoIP 911 and Door Controls (`RS.MI`, `RC.RP`):**
   - **Observation:** Building Principals confirmed backup cell phones exist in main offices, but the team could not verify on the spot whether exterior door mag-locks and intercoms at Oak Ridge Elementary and Creekside Elementary fail safe or depend on the main district switch.
   - **Operational Impact:** Disconnecting network segments blindly could interrupt campus 911 dialing or door access controls during student arrival.
   - **Recommendation:** Conduct a 1-hour joint IT and Facilities walk-through of all 7 schools to build a one-page per-campus life-safety dependency sheet and store it inside the offline command binder.

## 7. Improvement Plan (Action Tracker)

| Action ID | Corrective Action | NIST CSF 2.0 Category | CoSN CCRE Stage | Priority (30 / 60 / 90 Day) | Owner Role | Target Date | Verification Evidence Required | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IP-01` | Populate full internal, cyber insurer, MS-ISAC, CISA, and FBI contacts in Contact Roster and distribute printed offline binders to all 8 roles | `GV.RR`, `RS.CO` | Build Your Foundation | 30 Day | CIO / IT Director & Finance Director | 2026-11-06 | Signed binder distribution log and dated printout | In Progress |
| `IP-02` | Execute signed Role Card 8 (Pre-Named Isolation Authority) and Emergency Patch Pre-Authorization form with Superintendent, CIO, and Designated Backup | `GV.PO`, `GV.RR`, `PR.PS` | Build Your Foundation | 30 Day | Superintendent & CIO / IT Director | 2026-11-13 | Signed PDF and physical copies filed in offline binder | Open |
| `IP-03` | Audit and document VoIP 911, analog fallback lines, door controls, and PA/bell network dependencies across all 7 Oak Ridge schools | `RS.MI`, `RC.RP` | Strengthen Your Team | 60 Day | Facilities Supervisor & CIO / IT Director | 2026-12-11 | Completed 7-school life-safety dependency table + test call log | Open |
| `IP-04` | Enforce phishing-resistant MFA (FIDO2 keys or number matching) on all Finance, Payroll, and IT administrator accounts and verify help-desk out-of-band callback rule | `PR.AA` | Strengthen Your Team | 60 Day | Information Security Lead | 2026-12-18 | IdP policy export showing 100% enrollment + help-desk script | Open |
| `IP-05` | Conduct full timed clean-room restore drill of the financial ERP server from immutable backup and document recovery time | `PR.IR`, `RC.RP` | Lead with Resilience | 90 Day | Information Security Lead & Finance Director | 2027-01-15 | Dated restore log showing elapsed time and checksum verification | Open |

## 8. CoSN CCRE Cybersecurity Rubric (CR) Evidence Package

Artifacts archived together in Oak Ridge Public Schools' restricted Leadership Readiness Vault (and printed in the central office offline binder) to substantiate the Spring 2027 CoSN Cybersecurity Rubric self-assessment review:

- [x] Dated participant roster and sign-in sheet (9 internal leaders + 1 county evaluator, 2026-10-15)
- [x] Completed Incident Log ([Excel .xlsx](../downloads/excel/incident-log.xlsx) | [CSV](../templates/incident-log.csv)) from the exercise (19 timestamped entries)
- [x] Completed Tabletop Readiness Checklist ([Excel .xlsx](../downloads/excel/tabletop-readiness-checklist.xlsx) | [CSV](../templates/tabletop-readiness-checklist.csv)) updated post-hotwash
- [x] Final approved After-Action Report and Improvement Plan (this document)
- [ ] Copies of signed Role Card 8, Emergency Patch Pre-Authorization, 7-school life-safety sheet, and MFA export (to be attached at 30-day and 60-day reviews)

## 9. Sign-Off and Next Exercise Date

- **Reviewed by (CIO / IT Director):** Alex Morgan, Director of Technology | **Date:** 2026-10-23
- **Reviewed by (Superintendent / Cabinet Sponsor):** Dr. Jordan Taylor, Superintendent | **Date:** 2026-10-23
- **30-Day Progress Check Date:** 2026-11-16
- **Next Scheduled Tabletop Exercise & Scenario:** 2027-03-18, Scenario 03 (Third-Party Edtech Vendor Data Breach) with County IT and District Legal Counsel

---

## Ready to Build Your Own?

- [Download Blank After-Action Report (Word .docx)](../downloads/word/after-action-report.docx)
- [Download Blank After-Action Report (PDF)](../downloads/pdf/after-action-report.pdf)
- [Open Blank After-Action Report Template Online](../templates/after-action-report.md)
- [Back to Start Here in 15 Minutes](../start-here.md)
