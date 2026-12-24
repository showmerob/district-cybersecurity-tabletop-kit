# Scenario 05: AI-Accelerated Automated Intrusion (ARTEX-Style Attack)

**Duration:** 60 to 90 minutes (5 core injects plus optional `T+75` inject)  
**Scenario Summary:** An agentic offensive framework such as ARTEX, a multi-agent AI penetration-testing framework that attackers have abused since 2026, drives a high-velocity, automated attack against `[District name]`'s internet-facing portals. Noisy reconnaissance against staff, family, and vendor-facing logins escalates to rapid credential and web application exploitation, then to lateral movement and a privileged access attempt, all within the same morning. The district must detect the automated pattern early, make containment decisions in minutes rather than days, and coordinate vendors, public-sector partners, law enforcement, and communications.

> **Facilitator note:** Reporting from the FBI, Microsoft Threat Intelligence, CrowdStrike, Palo Alto Networks Unit 42, and the UK NCSC describes ARTEX and similar agentic frameworks exploiting familiar weaknesses (internet-facing logins, web applications, compromised or weak credentials, and overlooked legacy services) rather than novel techniques, but at machine speed. The FBI reports some intrusions progressing from initial targeting to privileged access in under three hours, and Microsoft reports that, depending on configuration and defenses, ARTEX can advance from reconnaissance to persistent, privileged access in minutes. This scenario tests external asset visibility (`ID.AM`), identity hardening (`PR.AA`), detection of high-velocity automated activity (`DE.CM`, `DE.AE`), and fast, pre-authorized containment (`RS.MA`, `RS.MI`).

## Exercise Objectives (Mapped to NIST CSF 2.0)

1. **Recognize automated, high-velocity reconnaissance early (`DE.CM`, `DE.AE`):** Distinguish bursts of varied requests, rapid retries, and spikes in failed logins across multiple portals from routine scanning, and decide who reviews alerts outside business hours.
2. **Harden and protect internet-facing logins and web applications (`ID.AM`, `PR.AA`, `PR.PS`):** Confirm which portals are exposed, which accounts lack phishing-resistant multi-factor authentication (MFA), and which forgotten or legacy services remain reachable.
3. **Compress containment decisions in the first 15 to 60 minutes (`RS.MA`, `RS.AN`, `RS.MI`):** Use pre-authorized containment actions (account disablement, session revocation, blocking, temporary portal restrictions) without waiting for a full forensic picture.
4. **Limit lateral movement and privileged access (`PR.AA`, `RS.MI`):** Identify over-privileged accounts, service accounts, and flat network paths an automated agent could use to reach identity and administrative systems.
5. **Coordinate external escalation and communications under time pressure (`RS.CO`, `RC.CO`):** Engage hosted vendors, the cyber insurer, MS-ISAC, CISA, and law enforcement, and release accurate holding communications without speculating about attribution.
6. **Feed detection and hardening gaps into improvement (`ID.IM`):** Document logging, alerting, MFA, and attack-surface improvements as CoSN CCRE evidence.

## Participant Roster by Role

| Role | Recommended Participation | Focus During This Exercise |
| :--- | :--- | :--- |
| **CIO / IT Director** | Required | Technical Incident Commander, pre-authorized containment and downtime authority, Cabinet notification, vendor and external coordination. |
| **Cybersecurity Lead** | Required | Alert triage, correlation across web, identity, and firewall logs, IOC analysis, evidence preservation, MS-ISAC/CISA reporting. |
| **Identity / Systems / Network Administrators** | Required | MFA status, account lockouts and resets, session revocation, portal and firewall rules, internal lateral movement checks. |
| **Help Desk Lead** | Recommended | Surge of password reset and lockout calls, verifying callers before resetting credentials. |
| **Communications / PIO** | Required | Staff and family updates if portals are restricted, holding statements during fast-moving facts. |
| **Legal / Data Privacy Officer** | Required | Data exposure questions if student or staff records were accessed; insurer and counsel trigger. |
| **Superintendent / Cabinet** | Recommended | Approving temporary restriction of family-facing or staff-facing portals during the school day. |
| **External Partners (Optional)** | Recommended for joint drills | Hosted vendor contacts, city/county IT, state CISO/IT agency, MS-ISAC, or FBI field office contacts. |

## Setup and Materials

- Printed copies of the [First-Hour Incident Response One-Pager](../../printables/first-hour-incident-response.pdf) and [Role Cards Quick Sheet](../../printables/role-cards-quick-sheet.pdf)
- `[District name]` local [Contact Roster](../../templates/contact-roster.csv)
- Scribe copy of [templates/incident-log.csv](../../templates/incident-log.csv)
- Evaluator copy of [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv)
- Reference copies of [templates/comms-templates.md](../../templates/comms-templates.md) and [templates/after-action-report.md](../../templates/after-action-report.md)
- Optional: the AI-accelerated intrusions subsection of the [Incident Response Playbook](../incident-response-playbook.md) and the ARTEX and AI-assisted intrusion references in [Sources and Attribution](../sources.md)

---

## Timed Injects

### Inject 1 (`T+0`): Noisy Automated Reconnaissance Hits Internet-Facing Portals

**Scenario Update (Read Aloud):**  
It is Tuesday at 7:40 AM, before the first bell. Overnight monitoring flags an unusual burst of traffic against several `[District name]` internet-facing portals at once: the staff remote access portal, the family portal, a vendor-hosted online registration site, and an old summer program sign-up page that nobody remembers keeping online. The requests probe many different pages, parameters, and paths in quick succession, including odd variants and repeated retries, and error rates are well above normal. Source addresses rotate frequently. The overnight alert was logged but not escalated because each individual event looked like routine scanning.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** What pattern would tell you this is automated, agent-driven reconnaissance rather than routine internet background noise? Who reviews overnight alerts before staff arrive?
- **CIO / IT Director:** Do you open an incident log now, and what initial severity (`SEV-1` to `SEV-4`) do you assign to noisy reconnaissance with no confirmed compromise yet?
- **Identity / Systems / Network Administrators:** Can you list every internet-facing login and portal `[District name]` operates or hosts through vendors, including the forgotten summer program page?
- **Help Desk Lead:** If automated login attempts start locking accounts, how will the Help Desk tell a real staff member from an attacker calling to reset a password?

#### Expected Actions
- Open [templates/incident-log.csv](../../templates/incident-log.csv) and record the overnight alert time, the portals affected, and the observed pattern (bursts of varied requests, rapid retries, rotating sources).
- Assign at least `SEV-3` (Medium) while compromise is unconfirmed, and apply the severity escalation rule if evidence of successful access appears.
- Pull and preserve web, WAF, identity provider sign-in, and firewall logs for the overnight window before rotation.
- Start a rapid inventory of internet-facing portals and confirm which ones truly need to be public.

#### Facilitator Notes
Ask the team: *"If this activity had started at 2:00 AM, who would have seen it, and how long would it take for someone with authority to act?"* Remind participants that automated multi-agent activity often trades stealth for speed, so noisy traffic can be an early warning if logging and alerting are tuned to catch it.

---

### Inject 2 (`T+15`): Rapid Credential and Web Application Exploitation

**Scenario Update (Read Aloud):**  
At 7:55 AM, the identity provider shows thousands of failed sign-in attempts against staff accounts across the remote access and family-facing portals, followed by a smaller number of **successful** sign-ins to accounts that do not have MFA enforced, including two shared department accounts. At the same time, the vendor-hosted registration site reports unusual automated requests against its login and account lookup functions. The Help Desk begins receiving calls from staff whose accounts are locked, and one caller asks for an urgent password reset and MFA removal, claiming to be a building administrator preparing for the school day.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** Which successful sign-ins do you investigate first, and how do you determine whether the caller requesting an MFA removal is legitimate?
- **CIO / IT Director:** Do you escalate to `SEV-2` (High)? Which containment actions are pre-authorized so staff can act in minutes (disabling accounts, revoking sessions, forcing resets, temporarily restricting a portal)?
- **Identity Administrators:** Which accounts still lack MFA, and can you enforce it or block legacy authentication quickly without disrupting the school day?
- **Legal / Data Privacy Officer:** If the registration site exposes student records through account lookup, what do you need to know from the vendor about what was accessed?

#### Expected Actions
- Escalate to `SEV-2` (High) because successful sign-ins to accounts without MFA are confirmed.
- Disable or reset compromised and shared accounts, revoke active sessions and tokens (per [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final)), and require MFA re-registration through a verified out-of-band process.
- Direct the Help Desk to verify caller identity out of band using a pre-established directory number or secondary verification check before any password reset or MFA change, guarding against AI voice cloning and urgent impersonation calls ([FBI IC3 PSA241203](https://www.ic3.gov/PSA/2024/PSA241203), [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final)), and to flag unusual reset requests to the Cybersecurity Lead.
- Contact the registration vendor for logs, ask what records were accessed, and request rate limiting or temporary protective measures on login and lookup functions.

#### Facilitator Notes
Ask: *"Which containment steps can our team take without waiting for leadership approval, and which require a decision from the CIO or Superintendent?"* Capture any missing pre-authorization in the incident log.

---

### Inject 3 (`T+30`): Lateral Movement and Privileged Access Attempt

**Scenario Update (Read Aloud):**  
At 8:10 AM, one of the compromised staff accounts, a facilities coordinator, is used to sign in to an internal administrative console from an unfamiliar location. That account belongs to a group with broader permissions than the role requires. Directory and endpoint logs show rapid enumeration of groups, service accounts, and file shares, and an attempt to add a new credential to an application registration in the district's cloud tenant. The pace is far faster than a typical human intruder: several distinct actions occur within a few minutes.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** What evidence would confirm whether the attacker reached privileged access, and what logs must be preserved right now?
- **CIO / IT Director:** Do you escalate to `SEV-1` (Critical)? Which systems would you isolate first, and how do you avoid tipping off the attacker before evidence is captured?
- **Identity / Systems Administrators:** How quickly can you review recent privilege changes, new credentials, and application registrations, and remove anything unauthorized after evidence is preserved?
- **Superintendent / Cabinet:** If containment requires taking internal systems or portals offline during the school day, who makes that call and how fast?

#### Expected Actions
- Escalate to `SEV-1` (Critical) if privileged access or identity infrastructure compromise is suspected, following the playbook severity matrix.
- Disable the compromised facilities coordinator account, revoke its sessions, and review every action it took since the first successful sign-in.
- Preserve identity provider sign-in and audit logs, cloud audit records, and endpoint telemetry before making irreversible changes.
- Check for new credentials, privilege assignments, application registrations, and mailbox or forwarding changes, and hunt for lateral movement toward identity, backup, and administrative systems.
- Switch command coordination to `[Out-of-band bridge / phone line]` if email or collaboration tools may be exposed.

#### Facilitator Notes
Reinforce the core lesson: when an automated agent can move from reconnaissance to privileged access in minutes or a few hours, the district's advantage is preparation. Pre-agreed decision authority, least privilege, and tuned alerts buy back time.

---

### Inject 4 (`T+45`): Containment, Vendor and Law Enforcement Escalation, and Communications

**Scenario Update (Read Aloud):**  
At 8:25 AM, containment is underway: the compromised accounts are disabled, suspicious sessions are revoked, and the forgotten summer program page has been taken offline. The registration vendor confirms that automated requests accessed a limited set of account records but cannot yet say how many. Staff report that the family portal is intermittently unavailable, and a local reporter emails asking whether `[District name]` has been "hit by an AI hacking tool." The cyber insurer's hotline asks for a timeline and preserved logs.

#### Role-Specific Discussion Prompts
- **CIO / IT Director & Cybersecurity Lead:** Which external partners do you contact now (cyber insurer, panel IR firm, MS-ISAC, CISA, FBI or local law enforcement, hosted vendors), and what verified facts do you share?
- **Legal / Data Privacy Officer:** What must be preserved and reviewed before any statement about student data exposure, and when does breach counsel get involved?
- **Communications / PIO:** How do you respond to the reporter's question about an "AI hacking tool" without speculating about attribution or tools, and what do families need to know if portals are restricted?
- **Superintendent / Cabinet:** How do you brief the Board quickly with verified facts while the scope is still being confirmed?

#### Expected Actions
- Call `[Cyber insurer 24/7 hotline]` for SEV-1 incidents to preserve coverage and request breach counsel and a panel IR firm before signing outside vendor contracts.
- Report confirmed intrusion indicators to MS-ISAC and CISA ([cisa.gov/report](https://www.cisa.gov/report)), and consult leadership and counsel regarding FBI or local law enforcement and FBI IC3 ([ic3.gov](https://www.ic3.gov/)).
- Request logs and a written scope statement from the registration vendor, and preserve vendor correspondence.
- PIO drafts a brief, counsel-reviewed holding statement from [templates/comms-templates.md](../../templates/comms-templates.md) that explains verified service impacts, avoids attribution or tool claims, and never promises "no data was taken" before forensics finish.

#### Facilitator Notes
Point out that public reporting may describe attacker tooling, but district communications should stay focused on verified impacts and actions. Attribution is the job of investigators and law enforcement.

---

### Inject 5 (`T+60`): Recovery, Hardening, and Lessons for Machine-Speed Attacks

**Scenario Update (Read Aloud):**  
Simulated Day 2: The IR firm confirms the compromised accounts and removes an unauthorized credential added to the cloud application registration. No evidence of ransomware deployment is found. The registration vendor provides a preliminary list of affected records, which Legal is reviewing. Leadership asks what will change so the next automated attack is detected and contained faster.

#### Role-Specific Discussion Prompts
- **CIO / IT Director & Identity Administrators:** How will `[District name]` enforce phishing-resistant MFA for all staff and administrative accounts, remove shared accounts, and apply least privilege?
- **Cybersecurity Lead:** Which log sources and alert rules would have escalated the overnight reconnaissance, and how will alerts reach someone who can act after hours?
- **Systems / Network Administrators:** Which internet-facing services can be retired, restricted to trusted networks, or placed behind authenticated access?
- **Communications / PIO & Legal:** What follow-up update closes the loop with staff and families, and what notification review remains for affected records?

#### Expected Actions
- Enforce phishing-resistant MFA (such as FIDO2/WebAuthn, or number matching as an interim step, per [CISA MFA Guidance](https://www.cisa.gov/MFA) and [K12 SIX Essentials](https://www.k12six.org/essentials-series)) for staff, remote access, and administrative accounts, and eliminate shared accounts where possible (`PR.AA`).
- Maintain an inventory of internet-facing portals, retire forgotten services, and restrict administrative interfaces (`ID.AM`, `PR.PS`).
- Tune logging and alerting for high-velocity automated patterns such as bursts of varied requests, rapid retries, and spikes in failed sign-ins, with after-hours escalation (`DE.CM`, `DE.AE`).
- Document pre-authorized containment actions and decision authority for the first 15 to 60 minutes (`RS.MA`).
- Publish the After-Action Report and Improvement Plan within 10 business days, file it as CoSN CCRE Cybersecurity Rubric evidence, and schedule recurring timed refresher drills to sustain first-hour response speed ([NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final), [NIST SP 800-50 Rev. 1](https://csrc.nist.gov/pubs/sp/800/50/r1/final)).

---

### Optional Inject 6 (`T+75`, for 90-Minute Sessions): A Neighboring Organization Reports the Same Pattern

**Scenario Update (Read Aloud):**  
Three days later, a neighboring district and the city IT department report the same pattern of automated reconnaissance and login attempts against their portals. MS-ISAC shares indicators associated with agentic offensive framework activity.

#### Role-Specific Discussion Prompts
- **CIO & Cybersecurity Lead:** What sanitized indicators and lessons can `[District name]` share with neighboring districts, city/county IT, and MS-ISAC, and what should you ask them in return?
- **Communications / PIO:** If regional news coverage links several local organizations to "AI-driven attacks," how do you keep district messaging accurate and calm?

#### Expected Actions
- Compare shared indicators against district logs, keep enhanced monitoring active, and share sanitized indicators through existing public-sector channels (see [Multi-Agency Coordination](../multi-agency-coordination.md)).
- Offer to include regional partners in a future joint tabletop on AI-accelerated intrusions.

---

## Hotwash Debrief Questions

Use the final 10 to 15 minutes to capture immediate observations for [templates/after-action-report.md](../../templates/after-action-report.md):

1. How quickly would `[District name]` notice and escalate noisy automated reconnaissance against our internet-facing portals, including overnight or on weekends?
2. Which staff, shared, or administrative accounts still lack MFA, and how fast could we enforce it?
3. Which containment actions are pre-authorized so our team can act within the first 15 to 60 minutes of a machine-speed attack?
4. Are any forgotten or legacy internet-facing services still reachable, and who owns them?
5. How would the Help Desk verify a caller before resetting a password or removing MFA during an account lockout surge?
6. Which three 30-day fixes from today will we track in our Improvement Plan and use as CoSN CCRE evidence?

## Linked Templates

- [Incident Log CSV](../../templates/incident-log.csv)
- [Tabletop Readiness Checklist CSV](../../templates/tabletop-readiness-checklist.csv)
- [After-Action Report and Improvement Plan](../../templates/after-action-report.md)
- [Communications Templates](../../templates/comms-templates.md)
- [Contact Roster CSV](../../templates/contact-roster.csv)

## Related Resources

- [Facilitator Quick Reference One-Pager (Printable HTML)](../../printables/facilitator-quick-reference.html) | [PDF](../../printables/facilitator-quick-reference.pdf)
- [Tabletop Scenarios Hub](index.md)
- [Incident Response Playbook](../incident-response-playbook.md)
- [Multi-Agency Coordination Guide](../multi-agency-coordination.md)
- [Sources and Attribution](../sources.md)
- [After-Action Report Template](../../templates/after-action-report.md)
