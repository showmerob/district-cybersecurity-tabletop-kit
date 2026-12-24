# Scenario 03: Vendor Data Breach

**Duration:** 60 to 90 minutes (5 core injects plus optional `T+75` inject)  
**Scenario Summary:** A third-party edtech SaaS provider used across `[District name]` notifies the district that an unauthorized party accessed its cloud environment and exposed student personally identifiable information (PII) synced from the district's student information system (SIS).

> **Facilitator note:** Third-party vendor incidents are among the most frequent real-world K-12 privacy events, yet districts often practice only internal network attacks. This scenario tests supply chain risk governance (`GV.SC`), Data Privacy Agreement (DPA) enforcement, technical disconnection, and transparent family communication.

## Exercise Objectives (Mapped to NIST CSF 2.0)

1. **Verify vendor notice and inventory district exposure (`GV.SC`, `ID.AM`, `RS.AN`):** Confirm the authenticity of the vendor notice, identify exactly which student and staff data fields `[District name]` syncs to the vendor, and check whether the district's own SSO or rostering credentials were exposed.
2. **Enforce contractual and DPA protections (`GV.OC`, `GV.SC`, `ID.RA`):** Locate the executed DPA, verify breach notification timelines and vendor forensic cooperation duties, and involve legal counsel and cyber insurance early.
3. **Contain ongoing data flow and technical risk (`RS.MI`, `PR.AA`):** Decide whether to suspend automated SIS rostering syncs, revoke API keys/OAuth tokens, or pause student logins while the vendor investigates.
4. **Coordinate accurate, lawful communications (`RS.CO`, `RC.CO`):** Align Superintendent, Legal, Communications/PIO, and Principals when the vendor's public timeline moves slower or faster than community rumors.
5. **Improve third-party governance (`GV.SC`, `ID.IM`):** Capture vendor inventory, data minimization, and DPA tracking improvements for the After-Action Report and CoSN CCRE Cybersecurity Rubric evidence.

## Participant Roster by Role

| Role | Recommended Participation | Focus During This Exercise |
| :--- | :--- | :--- |
| **Legal / Data Privacy Officer** | Required | DPA review, statutory breach notification analysis, vendor accountability, privilege and insurer notice. |
| **CIO / IT Director** | Required | Technical Incident Commander, rostering/API disconnect call, vendor executive escalation, Cabinet brief. |
| **Cybersecurity Lead** | Required | Authenticating vendor notice, auditing SSO/API/SFTP keys, checking for secondary district compromise. |
| **Communications / PIO** | Required | Family, staff, and board messaging; coordinating or contrasting with vendor statements; media response. |
| **Superintendent / Cabinet** | Required | Executive decisions on pausing instructional tool use, board notification, family support posture. |
| **Building Principals** | Recommended | Supporting teachers who lose access to the platform mid-week and fielding parent phone calls. |
| **Finance / Operations (Procurement)** | Recommended | Contract status, renewal/termination remedies, insurance notice, cost recovery tracking. |

## Setup and Materials

- Printed copies of the [First-Hour Incident Response One-Pager](../../printables/first-hour-incident-response.pdf) and [Role Cards Quick Sheet](../../printables/role-cards-quick-sheet.pdf)
- `[District name]` local [Contact Roster](../../templates/contact-roster.csv)
- Scribe copy of [templates/incident-log.csv](../../templates/incident-log.csv)
- Evaluator copy of [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv)
- Reference copies of [templates/comms-templates.md](../../templates/comms-templates.md) and [templates/after-action-report.md](../../templates/after-action-report.md)
- *(Optional local prop)* A blank copy of `[District name]`'s standard Data Privacy Agreement (DPA) to test how quickly staff locate the breach-notice clause.

---

## Timed Injects

### Inject 1 (`T+0`): Urgent Breach Notice Email from Edtech SaaS Vendor

**Scenario Update (Read Aloud):**  
It is Thursday at 10:00 AM. The CIO / IT Director and Data Privacy Officer receive an email from the security team of a widely used **third-party K-12 assessment and learning SaaS platform** (`[Vendor X]`) that `[District name]` has used for grades 3 to 12 for four years. The email states that six days ago an unauthorized actor exploited a misconfigured cloud storage bucket and administrative support token inside the vendor's environment, and that `[District name]`'s tenant data "may have been accessed." The email attaches a brief FAQ link and asks `[District name]` to keep the notice confidential while the vendor completes its investigation.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** Before clicking any link in the notice, how do you verify this email is genuine and not a sophisticated phishing lure?
- **CIO / IT Director:** What initial severity (`SEV-1` to `SEV-4`) do you assign, and who do you notify in the first 15 minutes?
- **Legal / Data Privacy Officer:** Can you locate the executed DPA and contract for `[Vendor X]` within 10 minutes? How do you respond to a vendor asking for "confidentiality" when state law or district policy may require disclosure?
- **Finance / Operations (Procurement):** Do you know whether any individual schools or teachers also purchased separate add-ons or uploaded data to `[Vendor X]` outside central IT?

#### Expected Actions
- Authenticate the vendor notice via an independently established, known-good phone number or official vendor account contact before opening links, countering phishing or BEC impersonation ([CISA Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing), [FBI IC3 PSA241203](https://www.ic3.gov/PSA/2024/PSA241203)).
- Declare **`SEV-2` (High)** (monitoring for escalation to **`SEV-1`** once student PII scope is confirmed), open [templates/incident-log.csv](../../templates/incident-log.csv), and brief Superintendent and Legal.
- Pull the executed contract, Data Privacy Agreement (DPA), and data-sharing inventory to check exactly what data fields are synced (for example, student IDs, names, dates of birth, grade levels, demographic/IEP flags, parent emails, or assessment scores).
- Confirm with Legal Counsel that a vendor's request for confidentiality cannot override statutory public-district duties or prevent `[District name]` from consulting counsel, cyber insurance, or law enforcement.

#### Facilitator Notes
Ask a sharp, realistic question: *"Right now today, if a vendor emailed us at 10:00 AM, how many minutes would it take `[District name]` to produce an exact list of every data field we send that vendor?"*

---

### Inject 2 (`T+15`): Over-Shared Rostering Data and Active API Credentials Found

**Scenario Update (Read Aloud):**  
At 10:20 AM, IT inspects `[District name]`'s automated SIS rostering connector for `[Vendor X]`. They discover two troubling facts: (1) although the platform only needed student names, grade levels, and course rosters, an older nightly SFTP/API sync still exports **student home addresses, guardian contact details, free/reduced-price eligibility flags, and special education status codes** for both **current students and three prior graduating classes** (over 12,000 student records); and (2) the vendor's support portal had an active district API integration token that has not been rotated in two years.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead & CIO:** Should you immediately pause the nightly SIS sync, revoke the API/SFTP integration credentials, and inspect district SSO/IdP logs for any unauthorized sign-ins using the vendor's integration?
- **Legal / Data Privacy Officer:** How does discovering three years of historical student records and special education/program flags expand the district's legal risk and data-minimization review?
- **Building Principals & Superintendent:** If IT pauses `[Vendor X]` logins or rostering syncs today during a grading/testing week, what immediate instructional fallback do schools need?
- **Finance / Operations:** Should `[District name]` put its cyber insurance carrier on precautionary notice even though the breach happened inside the vendor's cloud?

#### Expected Actions
- Immediately rotate or revoke all district API keys, SFTP credentials, and OAuth/SSO tokens connected to `[Vendor X]`, pause non-essential automated SIS data exports until the vendor proves remediation, and audit district IdP logs for any unexpected access originating from vendor IPs or service accounts.
- Preserve copies of the vendor's notice, sync configuration, exported field schema, and district audit logs as evidence.
- Place a precautionary notice call to `[Cyber insurer 24/7 hotline]` and engage legal counsel; many cyber policies include contingent or third-party data-event coverage and require prompt notice.
- Send written, structured technical questions to `[Vendor X]` demanding: exact dates of unauthorized access, exact `[District name]` tables/files affected, confirmation of whether exfiltration occurred, whether third-party forensics are engaged, and whether the vendor has notified law enforcement and CISA/MS-ISAC.

#### Facilitator Notes
Highlight **data minimization** (`PR.DS`): districts routinely over-share SIS fields during initial setup and forget to prune graduated cohorts. Note this as a major improvement opportunity for the AAR.

---

### Inject 3 (`T+30`): National News Breaks Before Vendor Confirms District Details

**Scenario Update (Read Aloud):**  
At 1:00 PM (simulated progression), a national technology news outlet publishes a story revealing that `[Vendor X]` suffered a major breach affecting hundreds of U.S. school districts and that a threat actor claims to hold millions of student records. `[Vendor X]` has still not answered `[District name]`'s written questions about which specific `[District name]` student fields were exfiltrated. Within twenty minutes, parents begin calling school front offices and emailing School Board members asking whether `[District name]` uses `[Vendor X]` and whether their children's data was stolen.

#### Role-Specific Discussion Prompts
- **Communications / PIO:** `[District name]`'s use of `[Vendor X]` is public knowledge (parents see it on student devices). Do you issue a proactive holding statement to families and staff today even before the vendor finishes forensics, or wait?
- **Legal / Data Privacy Officer:** What phrases are safe and accurate to include in a holding statement, and what legal pitfalls must be avoided while facts remain unconfirmed?
- **Superintendent / Cabinet:** How do you brief School Board members right now so they are not blindsided by parent emails?
- **Building Principals:** What short script do school secretaries and teachers need so they respond consistently without guessing?

#### Expected Actions
- Issue a prompt, transparent, counsel-reviewed holding statement to families, staff, and the Board (adapted from [templates/comms-templates.md](../../templates/comms-templates.md) and aligned to [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) `RS.CO` and [SchoolSafety.gov Cybersecurity](https://www.schoolsafety.gov/cybersecurity)) confirming that: (1) `[District name]` uses `[Vendor X]`, (2) the vendor notified the district of a security incident inside the vendor's environment, (3) `[District name]`'s own internal network was **not** breached (if verified by IT), (4) the district has paused data syncing and is pressing the vendor for confirmed details, and (5) affected families will be notified directly as soon as verified facts are established.
- Escalate formally to **`SEV-1`** if confirmed student PII exfiltration is verified or high public disruption occurs.
- Provide front-office staff and Board members with unified talking points and a single district inquiry inbox/FAQ page.

#### Facilitator Notes
Pause and ask: *"What happens to family trust if parents learn from evening local news that our district uses `[Vendor X]` before hearing from us?"* Proactive transparency (sticking strictly to verified facts) almost always outperforms silence.

---

### Inject 4 (`T+45`): Vendor Confirms Student PII Exfiltration and Disputes Notice Responsibility

**Scenario Update (Read Aloud):**  
Two days later (simulated), `[Vendor X]`'s external forensic firm confirms that the unauthorized actor **exfiltrated `[District name]`'s exported student roster tables**, including student names, student IDs, dates of birth, home addresses, guardian contact details, and special education status flags for 12,400 current and former students. However, `[Vendor X]`'s legal team states that as a service provider, they believe **the school district** is solely responsible for notifying families, state regulators, and paying for any required credit/identity monitoring or mailings.

#### Role-Specific Discussion Prompts
- **Legal / Data Privacy Officer:** How do you enforce the executed DPA's breach-remediation, indemnification, and notification-cost clauses? Under applicable state law and FERPA, who holds the legal duty to notify parents and state agencies?
- **Superintendent & Finance / Operations:** If the vendor delays or disputes paying for family notifications, should `[District name]` wait for a legal settlement or proceed with statutory notifications on time and pursue contractual reimbursement later?
- **Cybersecurity Lead & CIO:** What technical evidence must the vendor provide (independent forensic summary, SOC 2 / remediation attestation, certificate of deletion for unnecessary historical data) before `[District name]` decides whether to reconnect or terminate the platform?

#### Expected Actions
- Legal Counsel (working with cyber insurer breach counsel) confirms statutory notification obligations and timelines under state student privacy / data breach statutes and FERPA (**confirming all legal requirements with counsel**); `[District name]` never misses a statutory deadline waiting on a vendor dispute.
- Legal sends a formal notice of breach / reservation of rights under the executed DPA demanding vendor cooperation, reimbursement of notification and monitoring costs (where provided by contract), and verified deletion of unneeded historical student data.
- CIO and Cybersecurity Lead keep automated SIS syncing paused and document conditions required for either safe resumption or orderly platform exit.
- Report the third-party K-12 breach details to MS-ISAC and CISA ([cisa.gov/report](https://www.cisa.gov/report)) to aid sector-wide defense.

#### Facilitator Notes
This inject highlights why strong **pre-contract DPA terms** (like those in the sibling *Edtech Vendor Evaluation Kit*) matter so much during an incident. Capture any missing DPA clauses or unvetted "shadow IT" apps in the incident log.

---

### Inject 5 (`T+60`): Direct Family Notification, Remediation, and Vendor Decision

**Scenario Update (Read Aloud):**  
Simulated Day 10: Counsel has finalized the verified affected-individual list (including graduated alumni whose records were still in the vendor's tenant). Direct written notifications and a dedicated family FAQ/support page are ready for release. Meanwhile, teachers ask whether they will regain access to `[Vendor X]` or transition to an alternative tool for spring instruction.

#### Role-Specific Discussion Prompts
- **Communications / PIO & Legal:** How do you ensure notifications reach both current families (in home languages) and former/graduated students whose addresses may be outdated?
- **CIO / IT Director & Superintendent:** What criteria determine whether `[District name]` keeps `[Vendor X]` under a corrected, minimized data sync or executes contract termination and demands a written Certificate of Data Deletion?
- **Cybersecurity Lead:** What technical safeguards will prevent over-sharing SIS fields and stale API tokens across **all** other district edtech vendors going forward?

#### Expected Actions
- Distribute counsel-approved direct notifications (including accessible and translated versions for families) plus a clear public FAQ explaining what happened, what data was affected, what `[District name]` has done, and what protective steps families can take.
- Establish a districtwide vendor rostering audit: trim every SIS connector to minimum necessary fields, automate graduation/exit purging, enforce annual API/SFTP credential rotation, and maintain a single central inventory of approved edtech apps and signed DPAs.
- Conduct the formal hotwash and file the After-Action Report as evidence for **NIST CSF 2.0 `GV.SC`** and **CoSN CCRE Stage 2 (third-party risk assessment)**.

---

### Optional Inject 6 (`T+75`, for 90-Minute Sessions): Teacher Uses Unapproved Replacement Tool

**Scenario Update (Read Aloud):**  
While `[Vendor X]` is paused, IT discovers that a group of teachers uploaded class rosters and student assessment spreadsheets into a free consumer web app that has no signed DPA with `[District name]`.

#### Role-Specific Discussion Prompts
- **Building Principals & CIO:** How do you support teachers with approved instructional alternatives quickly so staff do not turn to unvetted tools during an outage?
- **Legal / Data Privacy Officer:** What steps are required to remove student records from an unapproved free service?

#### Expected Actions
- Communicate approved interim instructional workflows clearly through Principals, reinforce software-approval rules without shaming teachers (applying [UK NCSC 10 Steps to Cyber Security](https://www.ncsc.gov.uk/collection/10-steps) guidance to fix workflow friction rather than blame staff), and work with Privacy/IT to request deletion of student records from the unapproved app.

---

## Hotwash Debrief Questions

Use the final 10 to 15 minutes to capture immediate observations for [templates/after-action-report.md](../../templates/after-action-report.md):

1. Could `[District name]` list every edtech SaaS vendor receiving student data, its exact exported fields, and its signed DPA location within 30 minutes today?
2. Are our automated SIS rostering connectors minimized to required fields only, and do they purge former students automatically?
3. Did we align quickly on when to inform families proactively versus waiting on a slow-moving vendor?
4. Do our current DPAs clearly specify vendor breach notification windows (such as 24 to 72 hours), forensic cooperation, and reimbursement of notification costs?
5. What top three supply-chain fixes will we complete in the next 30 days and record as CoSN CCRE evidence?

## Linked Templates

- [Incident Log CSV](../../templates/incident-log.csv)
- [Tabletop Readiness Checklist CSV](../../templates/tabletop-readiness-checklist.csv)
- [After-Action Report and Improvement Plan](../../templates/after-action-report.md)
- [Communications Templates](../../templates/comms-templates.md)
- [Contact Roster CSV](../../templates/contact-roster.csv)
