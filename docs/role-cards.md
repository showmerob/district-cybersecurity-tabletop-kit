# Incident Response Role Cards

During a real cybersecurity incident or a 60 to 90 minute tabletop exercise, speed and calm come from knowing exactly which decisions belong to your lane and which questions belong to another leader. This page defines core responsibilities, decision authority, and **first-60-minute checklists** for eight K-12 district role cards (seven core leadership and operational roles plus a pre-named isolation authority backup), aligned to **NIST CSF 2.0 (`GV.RR`, `RS.MA`, `RS.CO`, `RS.MI`, `RC.CO`)**, **NIST SP 800-61 Rev. 3 (Section 2.2)**, and **CoSN** emergency authority guidance.

> **Note for smaller districts:** Many K-12 districts do not have separate full-time administrators for every function below. One leader (for example, the Technology Director) may hold both the CIO / IT Director and Cybersecurity Lead cards, or the Superintendent may also serve as Communications / PIO. Combine cards deliberately in [templates/contact-roster.csv](../templates/contact-roster.csv) and always name a **backup designee** for every card - especially a **Pre-Named Isolation Authority** (Card 8) - so no single vacancy or unreachable leader stalls a first-hour response.

## Role Overview Matrix

| Role | Primary Lane | Key Decision Authority | Works Most Closely With |
| :--- | :--- | :--- | :--- |
| **1. CIO / IT Director** | Technical Incident Commander | Emergency isolation, technical escalation, system recovery order (with Superintendent) | Cybersecurity Lead, Superintendent, Legal, Finance |
| **2. Cybersecurity Lead** | Detection, Containment & Forensics | Triage, quarantine, session revocation, evidence preservation, threat hunting | CIO / IT Director, IR Firm, MS-ISAC, CISA |
| **3. Superintendent / Cabinet** | Executive Command & School Operations | School opening/delay/closure, Board notice, ransom policy stance, public approval | CIO / IT Director, Legal, PIO, Principals |
| **4. Communications / PIO** | Single-Voice Messaging & Rumor Control | Message drafting, channel selection, update cadence, media intake (with Legal/CIO review) | Superintendent, Legal, Principals |
| **5. Legal / Data Privacy Officer** | Statutory Compliance, Privilege & Vendor DPAs | Breach counsel engagement, legal privilege, statutory notice review, DPA enforcement | Superintendent, CIO, Cyber Insurer, Law Enforcement |
| **6. Building Principals** | Campus Continuity & Student Safety | Building offline operations, front-office scripts, student safety verification | Superintendent, PIO, IT Help Desk, Facilities |
| **7. Finance / Operations** | Payroll, Banking, Facilities & Emergency Spend | Payroll fallback, bank fraud alerts, emergency procurement, transport/nutrition ops | Superintendent, CIO, Legal, Cyber Insurer |
| **8. Pre-Named Isolation Authority (Designated Backup)** | Delegated First-Hour Containment ("Pull the Plug") | Pre-approved network or system isolation when Superintendent or CIO / IT Director is unreachable (after life-safety check) | Cybersecurity Lead, Facilities / Safety, CIO / IT Director, Superintendent |

---

## 1. CIO / IT Director

**Role Summary:** Serves as the **Technical Incident Commander** during SEV-1 and SEV-2 incidents. Connects technical realities to executive decisions, authorizes urgent containment and isolation steps, manages external technical partners, and leads clean recovery sequencing.

### Core Responsibilities
- Validate incident severity (`SEV-1` to `SEV-4`) and appoint a dedicated Scribe to maintain [templates/incident-log.csv](../templates/incident-log.csv).
- Authorize network isolation, account lockouts, or service shutdowns in coordination with the Superintendent (for school-day or life-safety impacts).
- Activate and coordinate external technical support (cyber insurance panel IR firm, managed security providers, city/county/state IT peers).
- Lead recovery sequencing (Tier 1 identity/network core, Tier 2 life-safety/payroll/finance, Tier 3 SIS/instruction).
- Protect IT staff from burnout during multi-day recoveries by organizing shift rotations.

### First-60-Minute Checklist
- [ ] Confirm alert validity and assign initial severity using the [Incident Response Playbook](incident-response-playbook.md).
- [ ] Name a Scribe and open [templates/incident-log.csv](../templates/incident-log.csv) with consistent timestamps.
- [ ] Move the response team to `[Out-of-band bridge / phone line]` if district email, chat, or SSO may be compromised.
- [ ] Direct IT staff **not** to reboot affected servers, reimage devices, or delete logs before volatile evidence is captured.
- [ ] Authorize surgical or broad isolation after verifying life-safety dependencies (911 phones, doors, bells/PA, HVAC) with Facilities.
- [ ] Confirm offline/immutable backup status with the Cybersecurity Lead and systems team.
- [ ] Deliver a concise, verified-facts-only first brief to the Superintendent and Legal / Data Privacy Officer.
- [ ] Coordinate with Legal and Finance to call `[Cyber insurer 24/7 hotline]` and request panel IR firm activation before signing third-party contracts.
- [ ] Set a fixed technical and command briefing cadence (every 60 minutes for `SEV-1`).

---

## 2. Cybersecurity Lead

**Role Summary:** Leads hands-on detection verification, scoping, technical containment, forensic evidence preservation, threat hunting, and technical indicator sharing with MS-ISAC, CISA, and the external IR firm.

### Core Responsibilities
- Distinguish false positives and routine IT outages from confirmed cybersecurity incidents (`DE.AE`).
- Execute immediate containment (host quarantine, account disablement, session/token revocation, malicious domain/IP blocking, mailbox rule and OAuth cleanup).
- Preserve volatile memory, cloud/IdP audit logs, EDR telemetry, firewall/DNS logs, and ransom notes with documented chain of custody (`RS.AN`).
- Hunt for attacker persistence (rogue admin accounts, web shells, scheduled tasks, compromised service accounts) before any system is restored.
- Share sanitized technical indicators of compromise (IOCs) with MS-ISAC, CISA ([cisa.gov/report](https://www.cisa.gov/report)), and trusted regional partners.

### First-60-Minute Checklist
- [ ] Verify the alert via a second independent log or console source and document initial indicators of compromise (IOCs).
- [ ] Quarantine affected endpoints or network segments (preferring network isolation over power-off to preserve RAM).
- [ ] Disable compromised accounts, revoke all active SSO/OAuth refresh tokens, audit registered MFA devices, and check inbox forwarding/deletion rules (following [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) and [CISA MFA Guidance](https://www.cisa.gov/MFA)).
- [ ] Export and snapshot high-churn logs immediately (IdP sign-ins, cloud audit logs, email gateway, EDR, firewall/VPN, DNS) to read-only storage.
- [ ] Record every collected forensic artifact with timestamp, collector, hash (where available), and storage location for chain of custody.
- [ ] Verify offline, air-gapped, or immutable backups are disconnected from compromised admin accounts.
- [ ] Prepare a sanitized technical indicator summary for MS-ISAC, CISA, and the incoming panel IR firm.
- [ ] Confirm zero unauthorized outbound data staging or active persistence on unaffected core systems.

---

## 3. Superintendent / Cabinet

**Role Summary:** Holds executive decision authority for `[District name]` operations, school opening or closure, School Board engagement, external spokesperson approval, and executive policy posture (including ransom demand decisions alongside Legal, Insurer, and Law Enforcement).

### Core Responsibilities
- Decide whether schools operate on offline continuity plans, delay opening, or close based on verified student safety and operational readiness.
- Keep the School Board President and Board members informed on verified facts through appropriate executive briefings.
- Approve external holding statements and major community updates vetted by CIO and Legal.
- Uphold federal FBI and CISA guidance discouraging ransom payment; ensure no district employee engages a threat actor independently.
- Authorize emergency budget flexibility, mutual aid requests, and staff shift coverage during extended outages.

### First-60-Minute Checklist
- [ ] Join `[Out-of-band bridge / phone line]` and receive the CIO's first verified-facts brief (separating confirmed facts from open questions).
- [ ] Confirm physical student safety status with Principals and Operations (911 phone access, door security, bell/PA, transportation).
- [ ] Make and communicate an explicit school-day operational decision (normal, offline continuity, delay, or closure) before bus rollout or dismissal windows.
- [ ] Confirm Legal Counsel and Cyber Insurer have been engaged for any `SEV-1` or potential student/staff PII incident.
- [ ] Brief the School Board President directly by phone so leadership is not surprised by media or parent inquiries.
- [ ] Review and approve the initial holding statement prepared by Communications / PIO and Legal.
- [ ] Establish executive briefing intervals and designate an acting deputy if the Superintendent is unavailable.

---

## 4. Communications / PIO

**Role Summary:** Owns clear, accurate, single-voice communication for district staff, families, School Board members, and news media. Prevents rumor spirals while protecting legal accuracy and investigation integrity.

### Core Responsibilities
- Draft holding statements, operational updates, front-office scripts, and media responses using [templates/comms-templates.md](../templates/comms-templates.md).
- Route every internal and external message through CIO (technical accuracy) and Legal Counsel (statutory and privilege review) before sending.
- Maintain pre-tested **backup communication channels** (SMS/text alert tool, external status page, backup phone tree, local news alert portals) that work even if the district website, SIS, or email is down.
- Monitor local social media and news inquiries to catch misinformation early without arguing online.
- Ensure family notifications are plain-language, accessible, and translated into primary district home languages, aligned with [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (`RS.CO`, `RC.CO`), [CISA Protecting Our Future](https://www.cisa.gov/topics/cybersecurity-best-practices/K12cybersecurity/protecting-our-future-cybersecurity-k12), and [SchoolSafety.gov Cybersecurity](https://www.schoolsafety.gov/cybersecurity) guidance on clear school-community communication.

### First-60-Minute Checklist
- [ ] Join `[Out-of-band bridge / phone line]` and confirm which communication tools are still working and trusted (never assume district email or SIS messaging is intact).
- [ ] Draft a short, verified **Holding Statement** using [templates/comms-templates.md](../templates/comms-templates.md) without speculating on root cause, attacker identity, or data exposure.
- [ ] Obtain rapid sign-off from CIO, Legal Counsel, and Superintendent before publishing any statement.
- [ ] Deliver a concise one-paragraph **front-office talking-points script** to Building Principals and receptionists so families receive consistent answers.
- [ ] Set a single media intake point and remind all staff to route reporter calls to Communications / PIO.
- [ ] Announce the next scheduled update time (even if the update simply confirms investigation continues) to reduce rumor pressure.
- [ ] Verify that no message promises "no data was taken" or uses the legal term "data breach" before forensics and Legal Counsel confirm facts.

---

## 5. Legal / Data Privacy Officer

**Role Summary:** Guides statutory compliance, student and employee privacy analysis, cyber insurance breach-counsel engagement, legal privilege, evidence preservation holds, vendor DPA enforcement, and law enforcement coordination.

> **Not legal advice:** Confirm every district legal protocol, attorney-client privilege structure, and state statutory notification timeline with `[District name]`'s appointed legal counsel.

### Core Responsibilities
- Engage cyber insurance panel **breach counsel** and direct panel forensic IR firms under legal counsel's supervision where appropriate.
- Issue formal litigation and evidence preservation holds so critical logs, emails, and backups are not overwritten.
- Assess federal (FERPA) and state student privacy / data breach notification obligations and timelines once verified forensic facts emerge.
- Locate and enforce third-party vendor Data Privacy Agreements (DPAs), breach notice deadlines, and indemnification clauses during vendor breaches.
- Coordinate with FBI and local law enforcement (including documenting any written law-enforcement delay request if applicable under state law).

### First-60-Minute Checklist
- [ ] Review initial verified facts with CIO and Superintendent; confirm whether regulated student or staff PII may be in scope.
- [ ] Direct or confirm the `[Cyber insurer 24/7 hotline]` notification so panel breach counsel and panel IR firm are engaged cleanly under policy terms.
- [ ] Advise the response team on disciplined written communication (record verified facts in the incident log; avoid speculative emails or unvetted chat threads).
- [ ] Confirm evidence preservation and chain-of-custody logging are underway with the Cybersecurity Lead.
- [ ] For vendor incidents, retrieve the executed contract and DPA immediately to confirm vendor notice, forensic cooperation, and deletion obligations.
- [ ] Review and approve the initial holding statement from Communications / PIO before release.
- [ ] Confirm ransom demand guardrails (no unauthorized threat-actor contact; coordinate with Superintendent, Insurer, and Law Enforcement).
- [ ] Open a statutory notice tracking sheet (state breach notice clock, state education agency rules, FERPA review, insurer deadlines).

---

## 6. Building Principals

**Role Summary:** Keeps campuses calm, safe, and focused on students while district technology teams contain and recover systems. Translates central updates into practical building routines for teachers, office staff, and families.

### Core Responsibilities
- Verify physical safety systems on campus whenever network or power connectivity is degraded (911 calling, door access, bell/PA, nurse/medication records, visitor check-in).
- Activate offline instructional and operational continuity procedures (paper attendance, pre-planned offline lessons, printed dismissal and bus rosters).
- Funnel staff technical observations to one designated IT reporting channel so help desk lines do not clog with duplicates.
- Deliver verified front-office scripts to secretaries and remind staff not to post speculation on social media.
- Support teachers with approved offline alternatives so staff do not upload student rosters to unvetted free consumer apps.

### First-60-Minute Checklist
- [ ] Check campus life-safety essentials immediately: test an outside/911-capable phone line (or confirm cell backup), verify exterior door locks, bell/PA, and nurse/student emergency binders.
- [ ] Activate paper attendance, paper visitor sign-in, and offline classroom fallback plans if SIS, Wi-Fi, or instructional portals are unavailable.
- [ ] Brief front-office staff with the approved holding script from Communications / PIO and route any news media inquiries directly to PIO.
- [ ] Collect suspicious screenshots or staff reports (for example, phishing messages or ransom screens) without forwarding active malicious links, and report them via `[IT help desk / reporting channel]`. Reinforce a blameless reporting culture so staff flag mistaken clicks immediately rather than hiding them ([UK NCSC Phishing Guidance](https://www.ncsc.gov.uk/guidance/phishing), [CISA Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)).
- [ ] Remind staff not to reboot locked/suspicious computers until IT instructs them, and not to share incident details on personal social media.
- [ ] Report any campus-specific safety, transportation, or special-education service gaps back to Superintendent / Cabinet.

---

## 7. Finance / Operations

**Role Summary:** Protects `[District name]` financial assets, ensures employee payroll and essential district services (transportation, nutrition, facilities) continue during technology disruptions, manages cyber insurance policy documentation, and authorizes emergency recovery spending.

### Core Responsibilities
- Protect bank accounts, payroll transmissions, wire/ACH workflows, and vendor payment systems against business email compromise (BEC) or ERP outages.
- Maintain offline access to cyber insurance policy numbers, deductible terms, broker contacts, and carrier 24/7 hotlines.
- Coordinate emergency continuity for transportation routing, student nutrition point-of-sale, HVAC/building automation, and physical facilities.
- Track all incident-related expenses (IR firm, overtime, replacement hardware, notification mailings, credit monitoring) using a dedicated cost code for cyber insurance reimbursement.
- Enforce dual-control approval and mandatory out-of-band phone callback verification to an independently established, pre-verified phone number before approving any payroll direct-deposit, wire, or vendor banking change. Because criminals now combine business email compromise with AI-generated voice cloning ([FBI IC3 PSA241203](https://www.ic3.gov/PSA/2024/PSA241203)), never rely solely on caller ID, voice familiarity, or contact numbers embedded in an email request.

### First-60-Minute Checklist
- [ ] Pull the offline copy of `[District name]`'s cyber insurance policy, policy number, deductible, and 24/7 breach hotline; support Legal and CIO on the initial claim call.
- [ ] If accounts, email, or ERP systems are affected, freeze pending vendor bank-account changes and employee direct-deposit updates until verified out of band.
- [ ] Alert the district's banking institution and payroll processor if financial credentials or payroll servers may be exposed, and confirm backup payroll transmission procedures.
- [ ] Confirm offline continuity for Facilities (building access, HVAC, backup generators), Transportation (printed bus routes), and Nutrition (manual meal counts).
- [ ] Open a dedicated incident cost code to track emergency procurement, staff overtime, and vendor invoices for insurance and board reporting.
- [ ] Confirm emergency spending authority with the Superintendent for rapid replacement hardware, hotspots, or backup equipment if needed.

---

## 8. Pre-Named Isolation Authority (Designated Backup)

**Role Summary:** Holds **written, pre-approved authority** to isolate affected systems, network segments, or internet connections ("pull the plug") during an active cybersecurity incident when the Superintendent or primary IT leader (CIO / IT Director) cannot be reached. Aligned to **NIST CSF 2.0 (`GV.RR`, `RS.MA`, `RS.MI`)**, **NIST SP 800-61 Rev. 3 (Section 2.2)**, and **CoSN** December 2026 emergency maintenance guidance, which recommends that IT leadership or a designated backup hold pre-approved authority to act and authorize necessary service interruptions without waiting for additional approval when immediate action is required.

| Delegation Field | Local Assignment (Complete Ahead of Time & Keep Offline) |
| :--- | :--- |
| **District** | `[District name]` |
| **Pre-Named Primary Designee** | `[Name, Title, Out-of-Band Cell / Backup Contact]` |
| **Pre-Named Secondary Backup** | `[Name, Title, Out-of-Band Cell / Backup Contact]` |
| **Unreachable Trigger Window (Kit default, set locally)** | `[e.g., 10 to 15 minutes after attempting all primary and backup out-of-band contacts for CIO / IT Director and Superintendent]` |
| **Written Authorization & Review Date** | `[Signed / Approved Date] | Next Review: [Annual Date]` |

> **Pre-tabletop verification:** Confirm the named primary and backup for network isolation ahead of every exercise on the [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit](../printables/pre-tabletop-contact-audit.html) ([PDF](../printables/pre-tabletop-contact-audit.pdf)) and record their out-of-band contacts in [templates/contact-roster.csv](../templates/contact-roster.csv). Pair this delegation with a signed [Emergency Patch Pre-Authorization Template](../templates/emergency-patch-preauthorization.md) ([PDF](../printables/emergency-patch-preauthorization.pdf)) so emergency security updates do not stall either.

### Core Responsibilities
- **Verify the unreachable trigger:** Activate delegated isolation authority only after attempting to reach the CIO / IT Director and Superintendent through every primary and backup channel on the offline out-of-band contact list within `[District name]`'s defined attempt window (Kit default, set locally: 10 to 15 minutes during active ransomware encryption, lateral spread, or ongoing data exfiltration).
- **Apply scoped containment authority (surgical first, broad when required):** Exercise pre-approved authority to quarantine specific endpoints, disable compromised accounts, isolate affected VLANs or public portals (surgical isolation), or disconnect core network segments / internet uplinks (broad isolation) when spread cannot be contained surgically.
- **Check life-safety dependencies first:** Follow **Decision Tree 2 (Do We Take Systems Offline?)** in the [Incident Response Playbook](incident-response-playbook.md) before cutting shared networks. Confirm analog or cellular 911 phone access, exterior door locks, bell/PA, intercoms, fire/security monitoring, and active state-testing impacts with Facilities / Safety and available building leaders before broad disconnection.
- **Preserve forensic evidence while isolating:** Prefer network isolation (EDR containment, switch-port disable, VLAN/firewall block) over powering off live servers unless active encryption makes immediate halt unavoidable, and confirm offline or immutable backups remain protected.
- **Maintain full documentation:** Record the exact timestamps of contact attempts, trigger decision, reason for isolation, specific systems or segments isolated, life-safety checks performed, and actions taken in [templates/incident-log.csv](../templates/incident-log.csv).
- **Notify leadership as soon as reachable:** Continue out-of-band outreach and deliver a concise, verified-facts brief to the Superintendent and CIO / IT Director the moment either leader comes online, transferring Technical Incident Command cleanly upon handoff.

### First-60-Minute Checklist
- [ ] Confirm active spread, encryption, or ongoing exfiltration via a second technical source with the Cybersecurity Lead or on-call engineer.
- [ ] Attempt to reach the CIO / IT Director and Superintendent via every listed out-of-band channel (cell call, SMS, backup email, backup executive designee) and log attempt timestamps in [templates/incident-log.csv](../templates/incident-log.csv).
- [ ] Once the defined attempt window expires without contact (or immediately if pre-authorized for confirmed active encryption), announce activation of **Pre-Named Isolation Authority** to the response bridge and Scribe.
- [ ] Run **Decision Tree 2 (Do We Take Systems Offline?)** in the [Incident Response Playbook](incident-response-playbook.md): prefer surgical isolation of affected hosts, VLANs, accounts, or portals; if broad network/internet isolation is required, verify 911 phones, doors, PA/intercoms, and emergency communications with Facilities / Safety first.
- [ ] Direct IT staff to isolate networks without wiping logs or rebooting affected hosts unless required to halt active encryption, and verify offline/immutable backups remain disconnected from compromised credentials.
- [ ] Log exact isolation time, justification, systems/segments taken offline, life-safety status, and any known school-day impacts in [templates/incident-log.csv](../templates/incident-log.csv).
- [ ] Alert Legal / Data Privacy Officer, Communications / PIO, and available Cabinet leadership so holding communications, school operations, and `[Cyber insurer 24/7 hotline]` escalation continue without delay.
- [ ] Notify the Superintendent and CIO / IT Director immediately as soon as reachable, review all actions taken, and transition command cleanly.

## Related Resources

- [Role Cards Quick Sheet One-Pager (Printable HTML)](../printables/role-cards-quick-sheet.html) | [PDF](../printables/role-cards-quick-sheet.pdf)
- [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit (Printable HTML)](../printables/pre-tabletop-contact-audit.html) | [PDF](../printables/pre-tabletop-contact-audit.pdf)
- [Emergency Patch Pre-Authorization Template](../templates/emergency-patch-preauthorization.md) | [Printable PDF](../printables/emergency-patch-preauthorization.pdf)
- [Incident Response Playbook](incident-response-playbook.md)
- [Contact Roster CSV](../templates/contact-roster.csv)
- [Tabletop Scenarios Hub](scenarios/index.md)
