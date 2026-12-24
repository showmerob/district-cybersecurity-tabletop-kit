# Scenario 02: Districtwide Ransomware

**Duration:** 60 to 90 minutes (5 core injects plus optional `T+75` inject)  
**Scenario Summary:** At 5:45 AM on a school morning, IT discovers active ransomware encryption across core district servers, knocking out the student information system (SIS), payroll processing, and district file shares. A ransom note threatens to publish stolen student and employee records unless `[District name]` pays within 72 hours.

> **Facilitator note:** This is the highest-value executive tabletop in the kit. Include the Superintendent, Cabinet, Principals, Legal, Communications, and Finance alongside IT so leadership practices school-day continuity and external escalation before an emergency hits.

## Exercise Objectives (Mapped to NIST CSF 2.0)

1. **Execute first-hour SEV-1 triage and containment (`DE.AE`, `RS.MA`, `RS.MI`):** Verify active ransomware, declare `SEV-1`, isolate affected networks safely while checking life-safety dependencies, and preserve volatile evidence and offline backups.
2. **Coordinate executive school-operations decisions (`GV.RR`, `RS.CO`):** Decide whether to open schools on offline procedures, delay, or close, while coordinating transportation, nutrition, phones, bells/PA, and payroll continuity.
3. **Engage external response and law enforcement partners early (`GV.RR`, `RS.CO`):** Activate the cyber insurance 24/7 hotline (panel breach counsel and IR firm), MS-ISAC, CISA, and FBI / local law enforcement cleanly.
4. **Apply federal and local guidance to ransom and extortion demands (`GV.RR`, `RS.CO`):** Handle a ransom demand and data-leak threat in alignment with FBI and CISA guidance discouraging payment, keeping all decisions within executive leadership, counsel, insurer, and law enforcement.
5. **Sequence clean recovery and improve readiness (`PR.IR`, `RC.RP`, `RC.CO`, `ID.IM`):** Prioritize restoration of identity, payroll, SIS, and instructional systems from verified immutable backups and document findings as CoSN CCRE Cybersecurity Rubric evidence.

## Participant Roster by Role

| Role | Recommended Participation | Focus During This Exercise |
| :--- | :--- | :--- |
| **Superintendent / Cabinet** | Required | School opening/closure authority, Board briefings, ransom policy stance, executive spokesperson. |
| **CIO / IT Director** | Required | Technical Incident Commander, isolation/shutdown authorization, backup verification, recovery sequencing. |
| **Cybersecurity Lead** | Required | Ransomware containment, forensic preservation, IOC hunting, MS-ISAC/CISA/IR firm technical coordination. |
| **Communications / PIO** | Required | Early morning family/staff alerts using backup channels, media inquiries, rumor control. |
| **Legal / Data Privacy Officer** | Required | Cyber insurer/breach counsel engagement, privilege, extortion/law enforcement coordination, statutory review. |
| **Building Principals** | Required | Life-safety verification (911 phones, doors, PA/bells), paper attendance, offline instruction, campus calm. |
| **Finance / Operations** | Required | Payroll continuity, bus routing/nutrition fallback, insurance policy details, emergency procurement. |
| **External Partners (Optional)** | Recommended for joint drills | City/county IT, state CISO/IT agency, CISA regional staff, or local law enforcement observer. |

## Setup and Materials

- Printed copies of the [First-Hour Incident Response One-Pager](../../printables/first-hour-incident-response.pdf) and [Role Cards Quick Sheet](../../printables/role-cards-quick-sheet.pdf)
- Printed offline copy of `[District name]`'s [Contact Roster](../../templates/contact-roster.csv) (including cyber insurance policy number and 24/7 hotline)
- Scribe copy of [templates/incident-log.csv](../../templates/incident-log.csv)
- Evaluator copy of [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv)
- Reference copies of [templates/comms-templates.md](../../templates/comms-templates.md) and [templates/after-action-report.md](../../templates/after-action-report.md)

---

## Timed Injects

### Inject 1 (`T+0`): Encryption Discovered Before School Opens

**Scenario Update (Read Aloud):**  
It is Wednesday at 5:45 AM; buses roll at 6:30 AM and first bells ring at 7:45 AM. The overnight systems alert wakes the CIO and Cybersecurity Lead: multiple virtual servers in the district data center are crashing, files are being renamed with an unfamiliar extension, and a text file named `READ_TO_RESTORE.txt` has appeared on domain controllers and file servers. The local student information system (SIS) server and district payroll server are unresponsive. District email is hosted in the cloud and still responds, but single sign-on (SSO) synced to on-premises directory servers is failing intermittently.

#### Role-Specific Discussion Prompts
- **CIO / IT Director:** What immediate isolation decision do you make in the first 10 minutes? How do you apply Decision Tree 2 (taking systems offline) while checking life-safety dependencies?
- **Cybersecurity Lead:** How do you halt spread without destroying forensic evidence or letting attackers reach your backup infrastructure?
- **Superintendent / Cabinet:** You receive an urgent phone call at 5:55 AM. What three facts do you need from the CIO and Operations before deciding whether to open schools, delay two hours, or close?
- **Building Principals & Finance / Operations:** Which building systems (VoIP phones, 911 calling, door locks, bell/PA, bus routing, lunch point-of-sale) stop working if the district network goes offline?

#### Expected Actions
- Declare **`SEV-1` (Critical)** immediately, name Technical Incident Commander and Scribe, and convene core leadership on `[Out-of-band bridge / phone line]` (do not rely on compromised internal systems or directory-dependent chat).
- Isolate core data center VLANs and disconnect compromised network segments after checking life-safety systems (phones/911, door access, fire alarms); avoid blindly powering off every server before preserving state unless active encryption requires immediate halt.
- Immediately verify that **offline, air-gapped, or immutable backups** are isolated and inaccessible from compromised domain admin credentials.
- Superintendent, CIO, Principals, and Operations rapidly assess whether schools can safely run offline (paper attendance, analog/cellular 911 phones, pre-printed bus rosters) or require a delay/closure before 6:30 AM bus rollout.

#### Facilitator Notes
This inject tests pre-dawn readiness. Ask: *"Where are the cell numbers for the Superintendent, Legal Counsel, Principals, and Cyber Insurer stored right now? If your network is down at 5:45 AM, can you reach them in 5 minutes?"*

---

### Inject 2 (`T+15`): School-Day Impact and Payroll Deadline

**Scenario Update (Read Aloud):**  
At 6:10 AM, IT confirms approximately 40% of on-premises servers and 120 administrative desktops are encrypted. Cloud-hosted email still functions for staff with active tokens, but new logins are failing. Building security cameras and VoIP phones in three schools depend on the isolated data center VLAN and are currently down (cell phones and POTS emergency lines remain operational). Finance alerts Cabinet that **biweekly district payroll for all employees is scheduled to transmit to the bank at 2:00 PM today**, and the payroll server is encrypted.

#### Role-Specific Discussion Prompts
- **Superintendent / Cabinet:** With 20 minutes before buses depart, what is your call on school operations today, and how do you notify families if the district website or SIS messaging portal is down?
- **Communications / PIO:** How do you push an urgent 6:15 AM message to staff and families using backup channels, and what do you say (and avoid saying)?
- **Finance / Operations:** What is your backup procedure to make payroll on time (for example, repeating prior pay-period batch with your bank/payroll processor) if the payroll server is unavailable?
- **Legal / Data Privacy Officer:** Who are you calling right now, and in what order?

#### Expected Actions
- Superintendent makes a clear go / delay / close decision grounded in physical student safety (confirmed 911 calling, door security, supervision, and transportation).
- PIO issues a brief, Legal-reviewed holding message via pre-verified backup mass-notification channels (SMS, backup phone tree, external status page, local media alerts) describing a "network outage / technology disruption" without speculating on cause or data impact, aligned with [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (`RS.CO`), [CISA Protecting Our Future](https://www.cisa.gov/topics/cybersecurity-best-practices/K12cybersecurity/protecting-our-future-cybersecurity-k12), and [SchoolSafety.gov Cybersecurity](https://www.schoolsafety.gov/cybersecurity).
- Legal and Finance call `[Cyber insurer 24/7 hotline]` immediately to open a claim and request panel breach counsel and a panel incident response firm; do not sign non-panel IR contracts without carrier approval.
- Finance contacts the district's bank/payroll processor to activate emergency payroll continuity (such as prior-period repeat or manual batch procedures).
- Cybersecurity Lead initiates notification to MS-ISAC and CISA ([cisa.gov/report](https://www.cisa.gov/report)) and prepares an FBI IC3 report ([ic3.gov](https://www.ic3.gov/)) with counsel.

#### Facilitator Notes
Pay attention to payroll. Many districts have never tested how employees get paid if the ERP/payroll server dies on payroll cutoff day. Log any gap directly in the incident log.

---

### Inject 3 (`T+30`): Ransom Note and Data Leak Threat

**Scenario Update (Read Aloud):**  
At 8:00 AM (simulated progression), the forensic review of `READ_TO_RESTORE.txt` reveals an organized ransomware group claiming to have spent nine days inside the network and exfiltrated **150 GB of files**, including HR records, student health and special education folders, and board financial records. The note demands a cryptocurrency payment within 72 hours and threatens to publish sample student records on a public leak site if `[District name]` contacts law enforcement or fails to open their negotiation portal. At the same time, a local television reporter emails the Superintendent and PIO asking whether `[District name]` has been hit by ransomware and whether student data was stolen.

#### Role-Specific Discussion Prompts
- **Superintendent / Cabinet & Legal:** What is `[District name]`'s posture on the ransom demand and the threat actor's warning not to call law enforcement? Who must be part of any decision?
- **Cybersecurity Lead:** How do you preserve the ransom note and investigate whether 150 GB actually left the network (firewall egress logs, cloud uploads, staging archives)?
- **Communications / PIO:** How do you respond to the television reporter within 30 minutes without confirming unverified claims or jeopardizing the investigation?
- **Building Principals:** Teachers are seeing rumors online and parents are calling front offices asking if their children's Social Security numbers or health records were stolen. What talking points do front-office staff need right now?

#### Expected Actions
- Follow **FBI and CISA guidance** ([CISA/MS-ISAC #StopRansomware Ransomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide)), which strongly discourages paying ransom; never obey a threat actor's demand to avoid law enforcement. Confirm that **no individual** contacts the negotiation portal; any ransom-related decision rests strictly with district executive leadership, legal counsel, cyber insurer, and law enforcement (FBI / local police).
- Preserve the ransom note and begin forensic verification of actual data exfiltration (network egress logs, endpoint telemetry) with the panel IR firm; never take a threat actor's claim at face value, nor dismiss it prematurely.
- PIO issues a short, accurate media and family update reviewed by Legal and CIO (using [templates/comms-templates.md](../../templates/comms-templates.md)) confirming a cybersecurity incident, noting law enforcement and external specialists are engaged, and committing to direct notification if investigation confirms personal information was affected.
- Principals receive a one-paragraph front-office script so every building gives families the exact same verified answers and routes media calls to the PIO.

#### Facilitator Notes
Watch for anyone saying *"Let's tell parents no student data was taken to calm them down."* Pause immediately and ask Legal and PIO what happens to district credibility if forensics later prove exfiltration occurred.

---

### Inject 4 (`T+45`): Backup Integrity Question and Multi-Agency Offer

**Scenario Update (Read Aloud):**  
At 11:00 AM, IT reports mixed backup news: the primary on-premises backup appliance was **partially wiped** by the attacker using a compromised domain admin account, **but** the immutable offline cloud/tape backup set from 11:00 PM last night appears intact and encrypted with separate credentials. However, restoring all core systems cleanly will take **4 to 7 days**. Meanwhile, the state CISO's office and your regional CISA advisor reach out offering technical coordination, and the county IT director offers spare clean laptops and mobile hotspots for district command staff.

#### Role-Specific Discussion Prompts
- **CIO / IT Director & Cybersecurity Lead:** How do you verify that the immutable backup set is truly malware-free and that attacker persistence is eradicated before restoring anything? What is your exact **Tier 1 / Tier 2 / Tier 3** restoration order?
- **Superintendent & Finance / Operations:** How does `[District name]` operate instruction, attendance, special education services, nutrition, and communications during a 5-day offline period?
- **Legal / Data Privacy Officer:** What agreements or documentation are needed to accept mutual aid hardware from county IT or coordinate threat data with state/federal partners?
- **Communications / PIO:** How do you set realistic expectations with families, staff, and the School Board about a multi-day recovery timeline?

#### Expected Actions
- Enforce clean-room recovery discipline: do **not** restore backups into a dirty Active Directory / identity environment. Rebuild clean identity infrastructure, rotate all privileged and service account credentials (including KRBTGT twice where applicable), scan restored images, and validate with the IR firm before reconnecting to production networks.
- Lock a clear restoration priority order: (1) Clean identity/network core and security monitoring, (2) Life-safety/phones and payroll/finance, (3) SIS and attendance/gradebooks, (4) Classroom instructional tools and general file shares.
- Accept mutual aid (clean laptops, hotspots, threat coordination) through documented handoffs (see [Multi-Agency Coordination](../multi-agency-coordination.md)).
- Issue a transparent multi-day operational plan to staff, families, and the School Board setting daily update times.

#### Facilitator Notes
Ask IT directly: *"Have we actually tested restoring our SIS and payroll database from our immutable backup in the last 12 months, and do we know how many hours it really takes?"*

---

### Inject 5 (`T+60`): Staged Recovery and Legal Notification Planning

**Scenario Update (Read Aloud):**  
Simulated Day 4: Clean identity infrastructure, phones, payroll, and the SIS have been restored under enhanced EDR monitoring, and schools are running smoothly. However, the forensic IR firm confirms that approximately 40 GB of files from one HR share and one student-services share were exfiltrated before containment. Breach counsel is reviewing the exact file inventory to determine statutory notification duties.

#### Role-Specific Discussion Prompts
- **Legal / Data Privacy Officer:** What is the sequence for data mining, individual notification letters, state attorney general or education agency notices, and credit/identity monitoring (confirmed with counsel and state law)?
- **Communications / PIO & Superintendent:** How do you communicate transparently with affected staff and families once counsel clears the verified facts, while balancing compassion and accuracy?
- **Cybersecurity Lead & CIO:** What sustained monitoring and staff fatigue management do you put in place over the next 30 days?

#### Expected Actions
- Legal Counsel and breach counsel oversee formal document review, statutory notification timelines under applicable state laws and FERPA, and board executive-session briefings.
- PIO prepares clear, plain-language family and employee notification letters, FAQ pages, and a dedicated call-center or support desk plan ready for counsel approval.
- CIO schedules rotating IT shifts to prevent staff burnout, keeps heightened endpoint/network monitoring active for at least 30 to 90 days, and plans a blameless post-incident hotwash and After-Action Report ([NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final)).

---

### Optional Inject 6 (`T+75`, for 90-Minute Sessions): Public Board Meeting and Funding Ask

**Scenario Update (Read Aloud):**  
Two weeks after recovery, the School Board holds a regular public meeting. Community members ask why the district was vulnerable, whether any ransom was paid, and what prevents a repeat attack next semester.

#### Role-Specific Discussion Prompts
- **Superintendent & CIO:** How do you present an honest, non-technical summary of what happened, what worked, and a prioritized multi-year resilience roadmap grounded in your CoSN CCRE Cybersecurity Rubric and NIST CSF 2.0?
- **Finance / Operations:** How do you structure post-incident funding requests (immutable backups, MFA, EDR, segmentation, tabletop cadence) using insurance findings and CCRE priorities?

#### Expected Actions
- Deliver a concise, transparent board briefing that protects sensitive security details (no IP addresses, unpatched details, or network diagrams in public packets) while clearly stating facts, confirming adherence to federal guidance on ransom, and presenting funded CCRE / CSF 2.0 improvement milestones.

---

## Hotwash Debrief Questions

Use the final 10 to 15 minutes to capture immediate observations for [templates/after-action-report.md](../../templates/after-action-report.md):

1. Could `[District name]` reach all seven leadership roles and its cyber insurer before 6:00 AM if district email and phones were down?
2. Did we know which life-safety and building systems (911 phones, doors, bells, HVAC, bus routing) depend on the central data center?
3. Are our backups genuinely immutable and protected by separate credentials, and when was the last verified full restore test?
4. Do we have a tested offline backup plan for payroll and school-day attendance?
5. Which three corrective actions from today will we complete in the next 30 days and record as evidence for our CoSN CCRE Cybersecurity Rubric?

## Linked Templates

- [Incident Log CSV](../../templates/incident-log.csv)
- [Tabletop Readiness Checklist CSV](../../templates/tabletop-readiness-checklist.csv)
- [After-Action Report and Improvement Plan](../../templates/after-action-report.md)
- [Communications Templates](../../templates/comms-templates.md)
- [Contact Roster CSV](../../templates/contact-roster.csv)
