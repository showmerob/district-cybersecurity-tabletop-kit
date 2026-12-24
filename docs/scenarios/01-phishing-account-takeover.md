# Scenario 01: Phishing and Account Takeover

**Duration:** 60 to 90 minutes (5 core injects plus optional `T+75` inject)  
**Scenario Summary:** A convincing phishing campaign disguised as a cloud-drive share invitation from a lookalike domain compromises multiple `[District name]` staff accounts and a privileged administrator account. Attackers create hidden mailbox forwarding rules and launch internal phishing targeting payroll and school staff.

> **Facilitator note:** Read the [Facilitator Guide](facilitator-guide.md) before leading this session. Remind participants to play the tools, MFA coverage, and logging retention `[District name]` has today.

## Exercise Objectives (Mapped to NIST CSF 2.0)

1. **Verify and classify an active identity compromise (`DE.CM`, `DE.AE`, `RS.MA`):** Confirm an account takeover across cloud sign-in and email logs and assign the appropriate severity level (`SEV-2` escalating toward `SEV-1` if privileged admin access is confirmed).
2. **Contain compromised accounts and attacker persistence (`PR.AA`, `RS.MI`):** Revoke active SSO/OAuth sessions and refresh tokens, reset credentials, inspect and remove malicious mailbox rules and OAuth app grants, and block the lookalike domain.
3. **Preserve cloud audit evidence (`RS.AN`):** Export sign-in, mailbox audit, and cloud-drive access logs before default retention rotates or cleanup deletes forensic clues.
4. **Coordinate internal communications and payroll protection (`RS.CO`, `PR.AT`):** Alert staff quickly without tipping off an active intruder inside district email, and verify Finance/HR controls against payroll or direct-deposit diversion.
5. **Document gaps for continuous improvement (`ID.IM`):** Identify MFA coverage gaps, conditional access weaknesses, and help-desk identity verification improvements for the After-Action Report and CoSN CCRE Cybersecurity Rubric evidence.

## Participant Roster by Role

| Role | Recommended Participation | Focus During This Exercise |
| :--- | :--- | :--- |
| **CIO / IT Director** | Required | Technical Incident Commander, severity call, Cabinet escalation, external partner check. |
| **Cybersecurity Lead** | Required | Sign-in/audit log scoping, session revocation, mailbox rule hunting, domain blocking, evidence preservation. |
| **IT / Help Desk & Identity Admin** | Required | Mass password resets, MFA enrollment/reset verification, caller identity verification. |
| **Communications / PIO** | Required | Staff warning message, handling staff confusion, holding statement if external contacts received phishing. |
| **Legal / Data Privacy Officer** | Required | Assessing whether student or staff PII in compromised mailboxes or cloud drives triggers statutory review. |
| **Finance / Operations (Payroll/HR)** | Required | Locking payroll/direct-deposit changes, verifying vendor bank-change requests. |
| **Superintendent / Cabinet** | Recommended | Executive oversight, approving districtwide forced password reset or downtime if needed. |
| **Building Principals** | Recommended | Helping staff recognize phishing, verifying office phone requests, supporting locked-out teachers. |

## Setup and Materials

- Printed copies of the [First-Hour Incident Response One-Pager](../../printables/first-hour-incident-response.pdf) and [Role Cards Quick Sheet](../../printables/role-cards-quick-sheet.pdf)
- `[District name]` local [Contact Roster](../../templates/contact-roster.csv)
- Scribe copy of [templates/incident-log.csv](../../templates/incident-log.csv)
- Evaluator copy of [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv)
- Reference copies of [templates/comms-templates.md](../../templates/comms-templates.md) and [templates/after-action-report.md](../../templates/after-action-report.md)

---

## Timed Injects

### Inject 1 (`T+0`): Suspicious Cloud-Drive Share Invitation Reported

**Scenario Update (Read Aloud):**  
It is Tuesday at 8:15 AM during a regular school day. Three teachers at `[High School / Elementary School]` call the IT help desk within ten minutes. Each received an email that appears to come from the district curriculum office sharing a file titled *"Updated_Spring_Schedule_Review"*. The link points to a lookalike domain closely mimicking `[District name]`'s cloud productivity portal. One teacher admits they entered their district username, password, and approved a multi-factor push prompt before noticing the page reloaded to a blank screen.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** What is your very first verification step, and what initial severity (`SEV-1` to `SEV-4`) do you recommend?
- **CIO / IT Director:** Who is named Technical Incident Commander and Scribe right now, and how do you check whether other staff received the same message?
- **Help Desk / Identity Admin:** If the teacher calls to reset their password, how do you verify their identity and ensure active sessions are terminated rather than left open?
- **Building Principals:** How do teachers currently report suspected phishing, and how fast does a report reach IT?

#### Expected Actions
- Verify the phishing URL and sender headers across email gateway logs; count how many district users received or clicked the link.
- Immediately disable or reset the confirmed compromised teacher account, **revoke all active SSO/OAuth sessions and refresh tokens** (per [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) and [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)), and audit registered MFA devices (checking whether the attacker registered a new MFA factor).
- Thank the reporting teachers promptly and avoid blame so staff continue reporting mistaken clicks within minutes instead of hiding them ([UK NCSC Phishing Guidance](https://www.ncsc.gov.uk/guidance/phishing), [CISA Phishing Guidance](https://www.cisa.gov/resources-tools/resources/phishing-guidance-stopping-attack-cycle-phase-one)).
- Block the lookalike domain and sender infrastructure at email and web/DNS filters.
- Open [templates/incident-log.csv](../../templates/incident-log.csv) at `SEV-3` or `SEV-2` (pending scope check) and preserve a copy of the original phishing email with full headers.

#### Facilitator Notes
Watch whether the team only mentions "reset the password." Prompt gently: *"Does resetting a password in our cloud platform automatically kill an active browser session token, or do we have to revoke sessions separately?"*

---

### Inject 2 (`T+15`): Privileged Account and Hidden Mailbox Rules Discovered

**Scenario Update (Read Aloud):**  
At 8:30 AM, identity provider logs show anomalous sign-ins from unfamiliar IP addresses across **eleven staff accounts**, including one **IT system administrator** who clicked the same link from a mobile device at 7:40 AM and one **district payroll specialist**. Audit logs reveal that three compromised accounts already have new hidden inbox rules auto-deleting security alerts and forwarding incoming mail containing the words *"invoice"*, *"direct deposit"*, and *"wire"* to an external webmail address.

#### Role-Specific Discussion Prompts
- **CIO / IT Director:** Does this change your severity level? Who needs to be notified immediately, and do you move command communications out of band?
- **Cybersecurity Lead:** What immediate actions must happen for the compromised IT administrator account and the payroll specialist account? What logs must be exported before remediation alters state?
- **Finance / Operations:** What steps do you take right now to freeze payroll, direct-deposit, or vendor payment changes?
- **Legal / Data Privacy Officer:** What initial questions do you ask IT to assess potential exposure of student or employee PII inside the eleven mailboxes and cloud drives?

#### Expected Actions
- Escalate immediately to **`SEV-1` (Critical)** or **high `SEV-2`** due to privileged administrator compromise and active mail forwarding.
- Move incident response coordination to `[Out-of-band bridge / phone line]` because district email and identity systems are actively compromised.
- Disable all eleven compromised accounts, revoke all sessions/tokens, audit privileged admin actions (new admin accounts, OAuth app consents, MFA policy changes, group membership changes), and export full IdP, email, and cloud-drive audit logs for preservation.
- Finance freezes direct-deposit and vendor ACH/wire changes and requires out-of-band phone verification for any recent payment requests.
- Brief Superintendent and Legal Counsel with verified facts only.

#### Facilitator Notes
Test whether the team remembers **OAuth app grants and newly added admin accounts**, not just inbox rules. Ask: *"If the attacker had 50 minutes inside an IT administrator account, where else could they have left a backdoor?"*

---

### Inject 3 (`T+30`): Internal Phishing Wave and External Partner Exposure

**Scenario Update (Read Aloud):**  
At 8:45 AM, two of the compromised accounts (before revocation completed) sent an internal email to **400 district staff** and **35 external parent-association and vendor contacts** containing a new credential-harvesting link disguised as a *"Mandatory Benefits Verification"* form. Meanwhile, the IT help desk phone lines are overwhelmed with staff asking whether the benefits email is legitimate, and a local parent posts a screenshot of the suspicious email from a district staff address on a community social media group.

#### Role-Specific Discussion Prompts
- **Communications / PIO:** How do you alert all staff rapidly if email itself is noisy or untrusted? What do you say to external recipients or parents asking about the social media post?
- **Building Principals:** How do you relay verified instructions to teachers and front-office staff in your building within 10 minutes?
- **Cybersecurity Lead:** Can your email platform recall or purge the internal phishing messages from all staff mailboxes? How do you identify everyone who clicked the second link?
- **CIO / IT Director:** Do you notify your cyber insurance carrier and MS-ISAC at this stage?

#### Expected Actions
- Purge the internal phishing emails across tenant mailboxes, block the second phishing domain, and pull click/sign-in logs for every recipient of the second wave.
- Send a concise, verified staff warning using an approved channel (SMS/alerting system, intranet banner, and principal cascade) instructing staff **not** to click the link and how to report if they entered credentials (see [templates/comms-templates.md](../../templates/comms-templates.md)).
- PIO prepares a brief holding statement reviewed by CIO and Legal addressing external recipients and the social media screenshot without speculating on data exposure.
- CIO and Legal place a precautionary notice call to `[Cyber insurer 24/7 hotline]` and share malicious indicators (lookalike domains, sender IPs) with MS-ISAC.

#### Facilitator Notes
Notice whether Legal and PIO align before anything goes external. Ask: *"If we email staff from a district address warning them about a district phishing email, how will staff know our warning is real?"*

---

### Inject 4 (`T+45`): Sensitive Student and HR Files Accessed in Cloud Drive

**Scenario Update (Read Aloud):**  
At 9:00 AM, cloud-drive audit logs show that during the 45-minute window before session revocation, the attacker's IP downloaded a shared folder from the compromised payroll specialist's account containing a spreadsheet of **employee direct-deposit routing numbers and tax identifiers**, and viewed a shared drive folder accessible to one compromised building administrator containing **special education accommodation summaries for 180 students**. No files were encrypted, and no ransom demand has been received.

#### Role-Specific Discussion Prompts
- **Legal / Data Privacy Officer:** How does confirmed download of employee financial/tax data and viewing of student special education summaries change your legal workflow? Who must be engaged under privilege?
- **CIO / IT Director:** What forensic evidence must be locked down right now to verify exactly which files were viewed versus downloaded?
- **Superintendent / Cabinet:** When and how do you brief the School Board President, and what support do affected staff and families need once facts are confirmed?
- **Finance / Operations:** Should `[District name]` notify its bank and payroll processor immediately?

#### Expected Actions
- Confirm **`SEV-1`** status and formally activate cyber insurance panel **breach counsel** and a **forensic incident response firm** under counsel's direction to verify exact file access and exfiltration scope.
- Preserve immutable copies of cloud-drive audit logs, mailbox audit logs, and affected file inventories with chain-of-custody entries in [templates/incident-log.csv](../../templates/incident-log.csv).
- Legal Counsel begins statutory review of state breach notification timelines, employee identity-protection requirements, and FERPA/state student privacy obligations (**confirming with counsel before sending any formal breach notice**).
- Finance notifies the district's banking institution and payroll processor to place heightened fraud monitoring on district accounts.
- Superintendent briefs the Board President confidentially on confirmed facts and next steps.

#### Facilitator Notes
Reinforce a critical K-12 lesson: **account takeover without ransomware can still be a `SEV-1` data privacy incident.** Ask Legal and CIO: *"Do our current cloud audit logs distinguish between a file being merely listed, previewed, or downloaded, and how many days of those logs do we retain?"*

---

### Inject 5 (`T+60`): Eradication Verification and Safe Return to Normal

**Scenario Update (Read Aloud):**  
It is now 9:15 AM (simulated afternoon progression: 4 hours later). All confirmed compromised accounts have been reset, sessions revoked, rogue inbox rules removed, and the second phishing wave purged. Forensic review confirms the compromised IT administrator did **not** create new global admin accounts, though one unauthorized third-party OAuth application was granted read access to one mailbox and has now been revoked. Staff are anxious about whether district email is safe to use again.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** What exact checklist proves eradication is complete before you lower severity from `SEV-1`?
- **CIO / IT Director:** What technical hardening steps (such as phishing-resistant MFA, disabling legacy auth, restricting user OAuth app consent, or tightening conditional access) should be deployed in the next 48 hours versus the next 30 days?
- **Communications / PIO & Principals:** What clear update restores staff confidence and reinforces reporting habits without blaming the staff who clicked?
- **Legal / Data Privacy Officer:** What next steps remain over the next 7 to 30 days for forensic validation and any legally required notifications?

#### Expected Actions
- Complete an eradication verification sweep: verify zero remaining suspicious inbox forwarding/deletion rules, zero unauthorized OAuth grants, zero rogue MFA devices, and clean sign-in logs across all privileged accounts.
- Implement immediate protective tightening (for example, restrict user consent for third-party OAuth apps, require phishing-resistant MFA such as FIDO2/WebAuthn or number-matching MFA as an interim step for admins and payroll staff per [CISA MFA Guidance](https://www.cisa.gov/MFA) and [K12 SIX Essentials](https://www.k12six.org/essentials-series), and block external auto-forwarding by default).
- Send a calm all-staff update confirming systems are safe, reminding staff how to spot and report spoofed cloud-drive shares ([CISA Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)), and explicitly avoiding blame so reporting speed improves ([UK NCSC Phishing Guidance](https://www.ncsc.gov.uk/guidance/phishing)).
- Report indicators and incident summary to MS-ISAC, CISA ([cisa.gov/report](https://www.cisa.gov/report)), and FBI IC3 ([ic3.gov](https://www.ic3.gov/)) as guided by counsel.

---

### Optional Inject 6 (`T+75`, for 90-Minute Sessions): Follow-Up Payroll Scam Attempt

**Scenario Update (Read Aloud):**  
Two days later, an attacker using reply-chain context harvested from one of the compromised mailboxes sends an email from a lookalike vendor domain asking Accounts Payable to update banking details for a `$145,000` construction progress payment due Friday.

#### Role-Specific Discussion Prompts
- **Finance / Operations:** Does `[District name]`'s current vendor banking-change policy catch this automatically via a mandatory callback to a previously verified phone number?
- **Cybersecurity Lead & Legal:** How do you alert key district vendors that prior email threads may be abused for business email compromise (BEC)?

#### Expected Actions
- Confirm strict dual-control and independently established, known-number phone callback verification for all vendor ACH/wire changes and employee direct-deposit updates, guarding against AI voice cloning and BEC reply-chain impersonation ([FBI IC3 PSA241203](https://www.ic3.gov/PSA/2024/PSA241203)).
- Send a brief, counsel-approved advisory to key district vendors warning them to verify any banking or invoice changes by phone.

---

## Hotwash Debrief Questions

Use the final 10 to 15 minutes to capture immediate observations for [templates/after-action-report.md](../../templates/after-action-report.md):

1. How quickly could `[District name]` actually detect anomalous sign-ins and revoke active session tokens across our cloud platform today?
2. Do all privileged IT accounts, payroll staff, and executives currently use phishing-resistant MFA (not simple approve/deny push prompts)?
3. Can we purge a malicious internal email from all mailboxes and disable external auto-forwarding rules within 15 minutes?
4. Did everyone know which out-of-band communication channel to use once district email was untrusted?
5. What single 30-day fix from today's exercise will most strengthen our next CoSN CCRE Cybersecurity Rubric self-assessment?

## Linked Templates

- [Incident Log CSV](../../templates/incident-log.csv)
- [Tabletop Readiness Checklist CSV](../../templates/tabletop-readiness-checklist.csv)
- [After-Action Report and Improvement Plan](../../templates/after-action-report.md)
- [Communications Templates](../../templates/comms-templates.md)
- [Contact Roster CSV](../../templates/contact-roster.csv)
