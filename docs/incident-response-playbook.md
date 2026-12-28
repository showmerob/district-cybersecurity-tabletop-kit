# Incident Response Playbook

This playbook gives `[District name]` a calm, repeatable operating guide for the critical first hour and full lifecycle of a cybersecurity incident. It is structured around **NIST CSF 2.0** and **NIST SP 800-61 Rev. 3** (*Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*) and uses practical K-12 operational defaults labeled **Kit default (set locally)**.

> **Not legal advice:** Legal notification timelines, FERPA interpretations, state data breach rules, cyber insurance notice obligations, and law enforcement disclosures vary by state and contract. Confirm every external legal determination and notice with `[District name]` legal counsel.

## Severity Matrix (SEV-1 to SEV-4)

Assign an initial severity level during the first 15 minutes so everyone shares the same urgency, escalation path, and decision authority. Re-evaluate severity whenever new forensic or operational facts emerge. All thresholds below are **Kit default (set locally)**.

| Severity | Criteria and K-12 Examples | Who Is Notified Immediately | Decision Authority | Target Update Cadence |
| :--- | :--- | :--- | :--- | :--- |
| **SEV-1 (Critical)** | Active ransomware or destructive malware; compromised domain controller, identity provider (IdP), or global admin account; confirmed exfiltration or public exposure of student or staff PII; districtwide outage affecting instruction, payroll, phones, or building safety systems. | CIO / IT Director, Cybersecurity Lead, Superintendent / Cabinet, Legal / Data Privacy Officer, Communications / PIO, Finance / Operations, Building Principals (as ops impacted), Cyber Insurance 24/7 hotline, MS-ISAC, CISA, FBI / local law enforcement. | **Superintendent** for school closures, public statements, and ransom policy; **CIO / IT Director** for emergency isolation and recovery sequencing; **Legal Counsel** for privilege and statutory notices. | Every 60 minutes (command bridge) |
| **SEV-2 (High)** | Compromised privileged staff account or multi-user phishing compromise; actively exploited vulnerability on a public-facing district server; verified third-party edtech SaaS breach notification affecting `[District name]` student or staff data; localized outage of one core district system. | CIO / IT Director, Cybersecurity Lead, Legal / Data Privacy Officer, Superintendent (or Cabinet designee), Communications / PIO (standby), Cyber Insurance notice check, MS-ISAC. | **CIO / IT Director** and **Cybersecurity Lead** for containment and technical escalation; **Legal / Data Privacy Officer** for vendor and privacy assessment. | Every 2 to 4 hours |
| **SEV-3 (Medium)** | Single non-privileged staff or student account takeover contained quickly with no broad lateral movement; isolated malware detected and quarantined on one endpoint; misconfigured internal share discovered before confirmed external exposure. | Cybersecurity Lead, IT Operations Lead, affected building principal or department supervisor (as needed), Data Privacy Officer if PII access is suspected. | **Cybersecurity Lead** or **IT Operations Lead**. | Daily until closed |
| **SEV-4 (Low)** | Unsuccessful phishing campaign blocked or reported without credential entry; routine port scanning or blocked brute-force attempts; minor acceptable-use issue with no unauthorized data or system access. | IT Security / Help Desk ticket queue; logged for weekly security trend review. | **IT Security / Help Desk Analyst**. | Weekly summary |

> **Severity escalation rule (Kit default, set locally):** When in doubt between two severity levels during the first 30 minutes, classify at the **higher** severity until facts allow a documented downgrade.

## First-Hour Checklist (Minutes 0 to 60)

Print and keep the companion [First-Hour Incident Response One-Pager](../printables/first-hour-incident-response.pdf) in an offline physical binder alongside your printed [Contact Roster](../templates/contact-roster.csv).

### Minutes 0 to 15: Verify, Classify, and Open Command

- [ ] **Verify the signal:** Confirm the alert using a second independent source (endpoint detection console, IdP sign-in logs, firewall logs, or direct phone call to the reporting user) to distinguish a security event from a routine outage or false positive.
- [ ] **Assign initial severity (SEV-1 to SEV-4):** Use the matrix above and record the time of declaration.
- [ ] **Name Incident Commander and Scribe:** Typically CIO / IT Director (or Cybersecurity Lead until CIO joins) as Technical Incident Commander, plus a dedicated Scribe who opens [templates/incident-log.csv](../templates/incident-log.csv) using consistent timestamps (UTC or local time with time zone).
- [ ] **Switch to out-of-band communications:** If district email, chat, or the identity provider may be compromised, move command coordination immediately to `[Out-of-band bridge / phone line]` or an approved out-of-band messaging channel. Assume an attacker inside email or chat can read messages sent there.
- [ ] **Freeze destructive changes:** Direct IT staff **not** to reboot affected servers, reimage laptops, or delete compromised mailboxes before volatile evidence and logs are captured.

### Minutes 15 to 30: Contain and Preserve Evidence

- [ ] **Contain active spread:** Network-isolate affected endpoints, disable compromised accounts, revoke active SSO/OAuth sessions and refresh tokens (per [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) session management and [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) `RS.MI` guidance), block malicious sender domains or C2 indicators, and inspect inbox forwarding/delegation rules.
- [ ] **Protect reporting psychological safety:** Thank staff who report suspicious clicks or emails promptly rather than blaming them; [UK NCSC phishing defense guidance](https://www.ncsc.gov.uk/guidance/phishing) and [CISA Phishing Guidance](https://www.cisa.gov/resources-tools/resources/phishing-guidance-stopping-attack-cycle-phase-one) note that blame drives mistakes underground and delays containment during the critical first hour.
- [ ] **Preserve volatile state and high-value logs:** Capture memory/process state if tooling permits, and export or snapshot IdP sign-in logs, cloud audit logs, EDR telemetry, DNS/firewall logs, and affected server logs before log rotation overwrites them.
- [ ] **Protect backups immediately:** Verify that offline, air-gapped, or immutable backups remain intact and disconnected from any potentially compromised administrative credentials.
- [ ] **Deliver first verified executive brief:** Brief the Superintendent and Legal / Data Privacy Officer using verified facts only. Clearly separate confirmed findings from open questions.

### Minutes 30 to 60: Escalate Externally and Stabilize Operations

- [ ] **Engage cyber insurance early:** For SEV-1 or potential SEV-2 incidents, call `[Cyber insurer 24/7 hotline]` to preserve coverage and request pre-approved breach counsel and a panel incident response (IR) firm before signing outside vendor contracts.
- [ ] **Notify public-sector cybersecurity partners:** Report SEV-1 or confirmed intrusion indicators to MS-ISAC, CISA ([cisa.gov/report](https://www.cisa.gov/report)), and local law enforcement / FBI IC3 ([ic3.gov](https://www.ic3.gov/)) as advised by leadership and counsel.
- [ ] **Prepare a holding statement:** Communications / PIO drafts a brief, accurate holding statement from [templates/comms-templates.md](../templates/comms-templates.md), reviewed by CIO and Legal before release, following [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (`RS.CO`, `RC.CO`), [CISA Protecting Our Future](https://www.cisa.gov/topics/cybersecurity-best-practices/K12cybersecurity/protecting-our-future-cybersecurity-k12), and [SchoolSafety.gov Cybersecurity](https://www.schoolsafety.gov/cybersecurity) crisis communication practices. Never speculate about root cause or promise "no data was taken" before forensics finish.
- [ ] **Check school and business operations:** Coordinate with Building Principals (phones, PA/bells, doors, paper attendance) and Finance / Operations (payroll, banking fraud alerts, transportation, nutrition).
- [ ] **Lock the command cadence:** Schedule the next cross-functional briefing (60 minutes for SEV-1) and assign owners for open technical, legal, and operational questions.

## AI-Accelerated and Agentic Intrusions

Agentic offensive frameworks such as ARTEX use multiple AI agents connected to external large language models to automate reconnaissance, vulnerability discovery, credential testing, and exploitation with limited human input. Advisories and research published by the FBI (November 2026), Microsoft Threat Intelligence (November 2026), CrowdStrike (December 2026), Palo Alto Networks Unit 42 (November and December 2026), and the UK NCSC (November 2026) document state-backed and criminal actors using ARTEX in real intrusions (see [Sources and Attribution](sources.md)).

The defensive takeaway is practical: these tools generally exploit familiar weaknesses, such as internet-facing logins, web applications, compromised or weak credentials, and forgotten or legacy services, rather than novel zero-days, but at machine speed. Plan for a first hour in which reconnaissance, initial access, and privilege escalation can happen within minutes or a few hours. The same automation often trades stealth for speed and generates noisy traffic, which gives tuned logging and alerting a chance to catch it early.

### Before an Incident (Kit Default, Set Locally)

- **Harden internet-facing logins and MFA:** Enforce phishing-resistant MFA (such as FIDO2/WebAuthn or number matching as an interim step, per [CISA MFA Guidance](https://www.cisa.gov/MFA) and [NIST SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final)) for staff, remote access, and administrative accounts, remove shared accounts where possible, and require out-of-band Help Desk identity verification before any password reset or MFA change to counter AI voice cloning and impersonation ([FBI IC3 PSA241203](https://www.ic3.gov/PSA/2024/PSA241203)) (`PR.AA`).
- **Know and reduce what is exposed:** Maintain an inventory of internet-facing portals and services, retire forgotten or legacy sites, and restrict administrative interfaces to trusted networks or authenticated access (`ID.AM`, `PR.PS`).
- **Apply least privilege:** Limit over-privileged accounts, service accounts, and application permissions so a compromised account cannot quickly reach identity or administrative systems (`PR.AA`).
- **Detect high-velocity automated reconnaissance and scanning:** Collect and retain web, WAF, identity provider, and firewall logs, and alert on bursts of varied requests, rapid retries, unusual error rates, and spikes in failed sign-ins across multiple portals (`DE.CM`, `DE.AE`).
- **Make after-hours alerts actionable:** Confirm who receives and escalates alerts overnight, on weekends, and during breaks.
- **Pre-authorize emergency patching and isolation in writing:** Because CVE disclosures grew from 48,150 in 2025 to more than 119,000 through December 16, 2026 and attacks against newly disclosed vulnerabilities occur within minutes to hours ([CoSN December 2026 brief](https://www.cosn.org/wp-content/uploads/2026/12/When-Cybersecurity-Maintenance-Takes-Priority-Over-Scheduled-Maintenance.pdf)), give IT leadership and a designated backup advance written authority to deploy emergency security updates and authorize necessary short service interruptions without waiting for additional approval (`GV.PO`, `GV.RR`, `PR.PS`). Use the [Emergency Patch Pre-Authorization Template](../templates/emergency-patch-preauthorization.md) ([Printable PDF](../printables/emergency-patch-preauthorization.pdf)) and name an isolation backup under [Role Card 8: Pre-Named Isolation Authority](role-cards.md).

### During the First 15 to 60 Minutes

- **Treat noisy automated activity as a possible intrusion in progress:** Correlate alerts across portals and identity logs instead of dismissing each event as routine scanning.
- **Use pre-authorized containment:** Disable compromised accounts, revoke sessions and tokens, block abusive sources where effective, and temporarily restrict exposed portals based on decisions agreed before the incident (`RS.MA`, `RS.MI`).
- **Preserve evidence while containing:** Export identity, cloud audit, web, and firewall logs before rotation, and avoid irreversible changes before evidence is captured.
- **Escalate early:** Because timelines are compressed, contact the cyber insurer, MS-ISAC, CISA, hosted vendors, and law enforcement sooner rather than later for SEV-1 or suspected SEV-2 incidents.
- **Keep communications factual:** Describe verified impacts and actions, and avoid speculating about attacker tools or attribution.

Practice this window with [Scenario 05: AI-Accelerated Automated Intrusion (ARTEX-Style Attack)](scenarios/05-ai-accelerated-intrusion.md).

## Incident Response Workflow (Detect to Improve)

This workflow aligns active operational steps (Detect, Analyze, Contain, Eradicate, Recover, Improve) to the NIST CSF 2.0 Functions and Categories used in NIST SP 800-61 Rev. 3.

```mermaid
flowchart TD
    D["1. DETECT (DE.CM, DE.AE)<br/>Alert, user report, or vendor notice.<br/>Verify adverse event from second source."]
    A["2. ANALYZE & TRIAGE (RS.MA, RS.AN)<br/>Confirm incident, assign SEV-1 to SEV-4,<br/>open incident log, move out-of-band."]
    C["3. CONTAIN & PRESERVE (RS.MI, RS.AN)<br/>Isolate hosts/VLANs, revoke sessions,<br/>preserve logs & volatile evidence,<br/>verify immutable backups."]
    ESC["PARALLEL: COORDINATE & COMMUNICATE<br/>(RS.CO, RC.CO)<br/>Brief Superintendent, Legal, Insurer,<br/>MS-ISAC, CISA, Law Enforcement, PIO."]
    E["4. ERADICATE (RS.MI)<br/>Remove malware, rogue accounts, mailbox<br/>rules, web shells; patch root cause;<br/>rotate compromised credentials."]
    R["5. RECOVER (RC.RP, RC.CO)<br/>Rebuild clean systems, restore verified<br/>backups, monitor closely, stage return<br/>of SIS, payroll, and school services."]
    I["6. IMPROVE (ID.IM)<br/>Blameless hotwash, AAR & Improvement Plan,<br/>update playbook, file evidence for<br/>CoSN CCRE Cybersecurity Rubric."]

    D --> A
    A --> C
    A -.-> ESC
    C -.-> ESC
    C --> E
    E --> R
    R -.-> ESC
    R --> I

    classDef detect fill:#0E7490,stroke:#0B5D73,color:#FFFFFF
    classDef contain fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    classDef core fill:#0B1F3A,stroke:#071529,color:#FFFFFF
    classDef improve fill:#166534,stroke:#14532D,color:#FFFFFF
    class D,R detect
    class C contain
    class A,E,ESC core
    class I improve
```

*Diagram description: A vertical six-step incident response flowchart with a parallel coordination branch. Step 1 Detect (DE.CM, DE.AE) verifies an alert, user report, or vendor notice. Step 2 Analyze and Triage (RS.MA, RS.AN) confirms an incident, assigns SEV-1 to SEV-4, opens the incident log, and moves to out-of-band channels. Step 3 Contain and Preserve (RS.MI, RS.AN) isolates hosts, revokes sessions, preserves evidence, and verifies immutable backups. Step 4 Eradicate (RS.MI) removes persistence, patches root cause, and rotates credentials. Step 5 Recover (RC.RP, RC.CO) rebuilds clean systems, restores verified backups, and stages school services back online. Step 6 Improve (ID.IM) runs a blameless hotwash, produces an after-action report and improvement plan, and files evidence for the CoSN CCRE Cybersecurity Rubric. A parallel Coordinate and Communicate box (RS.CO, RC.CO) runs alongside Analyze, Contain, and Recover to brief the Superintendent, Legal, Cyber Insurer, MS-ISAC, CISA, Law Enforcement, and PIO.*

## Evidence Preservation and Chain of Custody

Poor handling during the first hour can erase the only proof showing whether student or staff data was accessed. Preserving evidence protects forensic accuracy, cyber insurance reimbursement, statutory breach determinations, and potential law enforcement investigations.

### Practical Preservation Rules

1. **Prefer network isolation over powering off:** Unplugging or powering off an infected system destroys volatile RAM (where fileless payloads, encryption keys, or active command sessions may live). Use EDR network containment or disconnect the network cable / disable the switch port while leaving power on unless an IR specialist or immediate active encryption demands power-off.
2. **Export cloud and identity logs immediately:** Many default cloud, IdP, email, and firewall retention windows are short (7 to 30 days) or roll over rapidly under attack. Export audit logs, sign-in logs, OAuth app grants, inbox rule changes, and VPN/firewall logs to a clean, read-only storage location.
3. **Never alter original artifacts:** Work from forensic copies whenever inspecting disk images, suspicious email headers (`.eml` / `.msg`), ransom notes, or server logs.
4. **Capture screenshots and exact timestamps:** Screenshot ransom notes, suspicious admin portal changes, and error banners with a visible clock or log entry. Record exact time zone (UTC preferred for technical artifacts).
5. **Preserve physical and digital chain of custody:** For every piece of evidence collected, log the following fields in [templates/incident-log.csv](../templates/incident-log.csv) or an attached evidence sheet:
   - Unique artifact ID (for example, `EV-001`)
   - Description of source system, account, or file
   - Exact date and time collected (with time zone)
   - Name and role of the person who collected it
   - Cryptographic hash (such as SHA-256), when generated
   - Secure storage location (encrypted drive, restricted cloud vault, or locked cabinet)
   - Every custody transfer (date, time, released by, received by, purpose)

## Decision Trees

Use these three decision trees during real triage and tabletop exercises to avoid hesitation on high-stakes calls.

### Decision Tree 1: Is This a Cybersecurity Incident?

NIST SP 800-61 Rev. 3 distinguishes an **event** (any observable occurrence on computing assets), an **adverse event** (an event with negative consequences from any cause), and a **cybersecurity incident** (an adverse cybersecurity event that violates or threatens confidentiality, integrity, or availability and requires formal response).

```mermaid
flowchart TD
    Q1{"1. Observable anomaly or<br/>external report received?"}
    Q2{"2. Confirmed via second<br/>source (logs, console, user)?"}
    Q3{"3. Caused by benign outage,<br/>hardware failure, or planned change?"}
    Q4{"4. Unauthorized access, malware,<br/>data exposure, or security control bypass?"}
    FP["Close as false positive /<br/>routine event; log in ticket queue."]
    OPS["Handle via standard IT<br/>outage / change process.<br/>Monitor for security signs."]
    SEV4["Classify SEV-4 (Low)<br/>Log, tune detections,<br/>review weekly."]
    INC["DECLARE CYBERSECURITY INCIDENT<br/>(SEV-1, SEV-2, or SEV-3)<br/>Open incident-log.csv &<br/>start First-Hour Checklist."]

    Q1 -->|Yes| Q2
    Q2 -->|No / False alert| FP
    Q2 -->|Yes| Q3
    Q3 -->|Yes, confirmed benign| OPS
    Q3 -->|No or Uncertain| Q4
    Q4 -->|No, blocked attempt only| SEV4
    Q4 -->|Yes or Suspected| INC

    classDef decision fill:#EDF2F8,stroke:#0B1F3A,color:#0B1F3A
    classDef alert fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    classDef ok fill:#ECFEFF,stroke:#0E7490,color:#0B1F3A
    class Q1,Q2,Q3,Q4 decision
    class INC alert
    class FP,OPS,SEV4 ok
```

*Diagram description: Decision tree for determining whether an alert is a cybersecurity incident. Question 1 asks if an observable anomaly or report was received. Question 2 checks confirmation from a second source; if unconfirmed or false, close as a false positive. Question 3 checks if it was caused by a benign outage, hardware failure, or planned change; if confirmed benign, handle through normal IT outage procedures. Question 4 asks if unauthorized access, malware, data exposure, or security control bypass occurred or is suspected; if blocked with no impact, classify as SEV-4 Low, and if yes or suspected, declare a cybersecurity incident (SEV-1, SEV-2, or SEV-3), open the incident log, and start the First-Hour Checklist.*

### Decision Tree 2: Do We Take Systems Offline?

Taking systems offline can stop ransomware or data theft within minutes, but cutting connectivity blindly can disrupt 911 calling, door access, HVAC, or school dismissal. Weigh active spread against life-safety dependencies.

```mermaid
flowchart TD
    S1{"1. Is active lateral spread,<br/>encryption, or ongoing data<br/>exfiltration occurring?"}
    S2{"2. Can we isolate ONLY the<br/>affected hosts, VLANs, accounts,<br/>or public service?"}
    S3{"3. Do affected systems support<br/>life-safety (911 phones, bells/PA,<br/>door locks, fire/security)?"}
    MON["Do NOT take core systems offline.<br/>Preserve logs, monitor closely,<br/>and patch or contain targeted issue."]
    SURG["SURGICAL ISOLATION<br/>Quarantine specific hosts/VLANs,<br/>revoke tokens, block egress.<br/>Keep unaffected schools online."]
    SAFE["COORDINATE LIFE-SAFETY FIRST<br/>Confirm analog/cell 911 backup and<br/>manual door/PA procedures with<br/>Facilities & Superintendent, THEN isolate."]
    BROAD["EMERGENCY SEGMENT / INTERNET CUT<br/>CIO & Superintendent approve broad<br/>disconnect; preserve volatile state;<br/>switch schools to offline continuity."]

    S1 -->|No / Contained| MON
    S1 -->|Yes or Uncontrolled| S2
    S2 -->|Yes| SURG
    S2 -->|No, spread is broad| S3
    S3 -->|Yes| SAFE
    S3 -->|No / Backups verified| BROAD
    SAFE --> BROAD

    classDef decision fill:#EDF2F8,stroke:#0B1F3A,color:#0B1F3A
    classDef alert fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    classDef teal fill:#0E7490,stroke:#0B5D73,color:#FFFFFF
    class S1,S2,S3 decision
    class BROAD,SAFE alert
    class MON,SURG teal
```

*Diagram description: Decision tree for deciding whether to take systems offline. Question 1 asks if active lateral spread, encryption, or ongoing exfiltration is occurring; if not, preserve logs and avoid taking core systems offline. If yes, Question 2 asks if surgical isolation of specific hosts, VLANs, accounts, or a single public service is sufficient; if yes, perform surgical isolation while keeping unaffected schools online. If spread is broad, Question 3 checks whether life-safety systems (911 phones, bells/PA, door locks, fire/security) depend on the network; if yes, verify analog or cellular backups and manual procedures with Facilities and the Superintendent first, then execute an emergency segment or internet cut approved by the CIO and Superintendent.*

> **Note when a primary leader is unreachable:** If the Superintendent or CIO / IT Director cannot be reached during active spread or encryption after attempting the offline out-of-band contact list, the district's pre-named backup under [Role Card 8: Pre-Named Isolation Authority (Designated Backup)](role-cards.md) executes Decision Tree 2 using advance written authority, logs all timestamps and isolated systems in [templates/incident-log.csv](../templates/incident-log.csv), and briefs leadership immediately as soon as reachable. For emergency security updates outside scheduled maintenance windows, use `[District name]`'s signed [Emergency Patch Pre-Authorization Template](../templates/emergency-patch-preauthorization.md) ([Printable PDF](../printables/emergency-patch-preauthorization.pdf)).

### Decision Tree 3: When to Call Outside Help

External partners are most helpful when contacted early, before critical logs roll over or insurance notice deadlines pass.

```mermaid
flowchart TD
    E1{"1. Is this SEV-1, suspected<br/>student/staff PII exposure, or<br/>beyond internal IT capacity?"}
    E2["STEP A: CYBER INSURER & COUNSEL<br/>Call cyber insurer 24/7 hotline first.<br/>Engage panel breach counsel &<br/>panel IR firm under legal direction."]
    E3{"2. Active intrusion, ransomware,<br/>nationwide/zero-day exploit, or<br/>extortion demand?"}
    E4["STEP B: PUBLIC CYBER & LAW ENFORCEMENT<br/>Report to MS-ISAC and CISA (cisa.gov/report).<br/>File FBI IC3 (ic3.gov) & contact FBI field<br/>office / local police with counsel."]
    E5{"3. Multi-jurisdiction impact or<br/>need surge / regional coordination?"}
    E6["STEP C: STATE & LOCAL PARTNERS<br/>Notify state CISO / state IT agency,<br/>city/county IT peers, and request state<br/>emergency/National Guard channels if needed."]
    INT["Handle internally with Cybersecurity Lead.<br/>Still share IOCs with MS-ISAC voluntarily<br/>to help protect peer school districts."]

    E1 -->|No - SEV-3/SEV-4 contained| INT
    E1 -->|Yes - SEV-1 or High SEV-2| E2
    E2 --> E3
    E3 -->|Yes| E4
    E3 -->|No, isolated vendor or internal issue| E5
    E4 --> E5
    E5 -->|Yes| E6
    E5 -->|No| DONE["Maintain insurer, counsel, and<br/>command cadence through recovery."]
    E6 --> DONE

    classDef decision fill:#EDF2F8,stroke:#0B1F3A,color:#0B1F3A
    classDef navy fill:#0B1F3A,stroke:#071529,color:#FFFFFF
    classDef alert fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    classDef teal fill:#0E7490,stroke:#0B5D73,color:#FFFFFF
    class E1,E3,E5 decision
    class E2,E4 alert
    class E6 navy
    class INT,DONE teal
```

*Diagram description: Decision tree for engaging outside help. Question 1 checks whether the incident is SEV-1, involves suspected student or staff PII exposure, or exceeds internal IT capacity; if not, handle internally and optionally share indicators with MS-ISAC. If yes, Step A calls the cyber insurer 24/7 hotline first to engage panel breach counsel and a panel incident response firm under legal direction. Question 2 checks for active intrusion, ransomware, zero-day exploitation, or extortion; if yes, Step B reports to MS-ISAC, CISA (cisa.gov/report), FBI IC3 (ic3.gov), and local law enforcement or the FBI field office with counsel. Question 3 checks for multi-jurisdiction impact or surge needs; if yes, Step C notifies the state CISO or state IT agency, city and county IT peers, and state emergency channels as applicable.*

## Notification and Legal Review

> **Not legal advice:** This section is an operational checklist only. Never interpret statutory definitions of a "security breach" or send formal legal breach notices without `[District name]` legal counsel and breach counsel (where engaged via cyber insurance).

Before sending external notifications or characterizing an event publicly:

1. **Preserve precise terminology:** Until forensics and legal counsel confirm unauthorized acquisition or access to regulated data, describe the event accurately as a "cybersecurity incident" or "network disruption," not a "confirmed data breach."
2. **Review federal, state, and local requirements with counsel:** Confirm applicable obligations under state data breach notification laws, state student data privacy statutes, FERPA (education records), state education agency reporting rules, and local board policies.
3. **Check contractual and insurance deadlines:** Many cyber insurance policies require prompt notice of suspected incidents (sometimes within 24 to 72 hours), and third-party vendor Data Privacy Agreements (DPAs) specify how quickly a vendor must notify the district and cooperate in an investigation.
4. **Coordinate law enforcement delay considerations:** In some states, law enforcement may request a temporary delay in public breach notification if immediate disclosure would impede an active criminal investigation. Legal counsel must document any such request in writing.
5. **Coordinate one message across audiences:** Use [templates/comms-templates.md](../templates/comms-templates.md) so staff, families, the school board, and local media receive consistent, verified updates on a predictable schedule.

## Ransom Demand Handling

> **Critical guidance on ransom demands:** Both the **FBI** and **CISA** strongly discourage paying a ransom. Paying a ransom does not guarantee that encrypted files will be safely decrypted, does not guarantee that stolen student or staff data will actually be deleted, does not prevent future attacks, and encourages further criminal targeting of school districts.

If a threat actor leaves a ransom note, contacts district leadership, or threatens to leak stolen data:

1. **Do not reply or negotiate independently:** No IT staff member, administrator, or board member should message the threat actor or open a negotiation chat without explicit authorization from the Superintendent, Legal Counsel, Cyber Insurer, and Law Enforcement.
2. **Preserve the demand as evidence:** Save full copies and screenshots of the ransom note, extortion emails, phone voicemails, leak-site references, and payment addresses, logging each item in your chain of custody.
3. **Convene the decision group immediately:** Any policy or response decision involving a ransom demand rests jointly with **district executive leadership (Superintendent and Board leadership as required by policy), legal counsel, the cyber insurance carrier (and panel breach counsel/negotiators where applicable), and law enforcement (FBI and local police)**.
4. **Consult official federal resources:** Follow the joint [CISA/MS-ISAC #StopRansomware Ransomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide), report the incident to [CISA](https://www.cisa.gov/report) and the [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/), and ask law enforcement whether a verified decryptor already exists for the ransomware variant before taking recovery shortcuts.
5. **Prioritize clean backup recovery:** Focus technical energy on validating offline/immutable backups, rebuilding clean infrastructure, and verifying that attacker persistence is fully removed before restoring services.

## Related Kit Resources

- [First-Hour Incident Response One-Pager (Printable HTML)](../printables/first-hour-incident-response.html) | [PDF](../printables/first-hour-incident-response.pdf)
- [Emergency Patch Pre-Authorization Template](../templates/emergency-patch-preauthorization.md) | [Printable HTML](../printables/emergency-patch-preauthorization.html) | [PDF](../printables/emergency-patch-preauthorization.pdf)
- [Role Cards and First-60-Minute Checklists](role-cards.md)
- [Multi-Agency Coordination Guide](multi-agency-coordination.md)
- [Tabletop Scenarios Hub](scenarios/index.md)
- [Incident Log CSV](../templates/incident-log.csv)
- [Communications Templates](../templates/comms-templates.md)
- [After-Action Report Template](../templates/after-action-report.md)
