# Scenario 04: Public Server Zero-Day

**Duration:** 60 to 90 minutes (5 core injects plus optional `T+75` inject)  
**Scenario Summary:** CISA and MS-ISAC issue an urgent advisory for a critical, actively exploited zero-day vulnerability in a widely used public-facing web server software product that `[District name]` runs to host its public web portal and external staff file-transfer gateway. Emergency patching, rapid asset inventory, threat hunting for web shells, and containment of possible compromise must happen in parallel.

> **Facilitator note:** Public-facing edge devices and web servers are often exploited within hours of vulnerability disclosure (and sometimes before a patch is released). This scenario tests asset visibility (`ID.AM`), emergency change authority (`PR.PS`), threat hunting (`DE.CM`, `DE.AE`), and disciplined containment (`RS.MI`).

## Exercise Objectives (Mapped to NIST CSF 2.0)

1. **Rapidly inventory internet-facing assets (`ID.AM`, `ID.RA`):** Identify every district-managed and externally hosted server running the vulnerable web server product within minutes, including legacy or forgotten appliances.
2. **Execute emergency patching or temporary isolation (`PR.PS`, `RS.MI`):** Decide whether to apply an emergency vendor patch immediately, apply interim mitigations, or take public-facing servers offline while checking operational impacts.
3. **Hunt for prior exploitation before and after patching (`DE.CM`, `DE.AE`, `RS.AN`):** Remember that patching a zero-day **does not** remove an attacker who already dropped a web shell or stole service credentials before the patch was applied.
4. **Coordinate evidence preservation, external reporting, and communications (`RS.CO`, `RC.RP`):** Preserve server logs and disk snapshots, coordinate with MS-ISAC/CISA/insurer if compromise is detected, and communicate cleanly if public district web services go offline temporarily.
5. **Feed vulnerability management gaps into improvement (`ID.IM`):** Document external attack-surface tracking, emergency maintenance authority, and DMZ segmentation improvements as CoSN CCRE evidence.

## Participant Roster by Role

| Role | Recommended Participation | Focus During This Exercise |
| :--- | :--- | :--- |
| **CIO / IT Director** | Required | Technical Incident Commander, emergency downtime/patching authority, Cabinet notification, external coordination. |
| **Cybersecurity Lead** | Required | Advisory triage, IOC hunting, web shell detection, forensic snapshot preservation, MS-ISAC/CISA reporting. |
| **Systems / Network / Web Administrators** | Required | Asset inventory, firewall/WAF rules, patching, DMZ egress inspection, clean rebuild if needed. |
| **Communications / PIO** | Required | Public website/portal downtime notice, parent/community updates via backup channels. |
| **Legal / Data Privacy Officer** | Required | Assessing exposure if files or databases behind the web server were accessed; insurer/counsel trigger. |
| **Superintendent / Cabinet** | Recommended | Approving unscheduled daytime downtime of public-facing portals or external staff access. |
| **External Partners (Optional)** | Recommended for joint drills | City/county IT, state CISO/IT agency, or CISA/National Guard cyber partner sharing threat intelligence. |

## Setup and Materials

- Printed copies of the [First-Hour Incident Response One-Pager](../../printables/first-hour-incident-response.pdf) and [Role Cards Quick Sheet](../../printables/role-cards-quick-sheet.pdf)
- `[District name]` local [Contact Roster](../../templates/contact-roster.csv)
- Scribe copy of [templates/incident-log.csv](../../templates/incident-log.csv)
- Evaluator copy of [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv)
- Reference copies of [templates/comms-templates.md](../../templates/comms-templates.md), [templates/after-action-report.md](../../templates/after-action-report.md), and `[District name]`'s signed [Emergency Patch Pre-Authorization Template](../../templates/emergency-patch-preauthorization.md) ([PDF](../../printables/emergency-patch-preauthorization.pdf))

---

## Timed Injects

### Inject 1 (`T+0`): Urgent CISA / MS-ISAC Zero-Day Advisory Arrives

**Scenario Update (Read Aloud):**  
It is Monday at 1:15 PM during the school day. `[District name]`'s Cybersecurity Lead receives an urgent flash alert from MS-ISAC and CISA warning of a **critical, unauthenticated remote code execution (RCE) vulnerability** being actively exploited in the wild against a widely used web server product (`[Web Server Software Y]`). An emergency vendor security patch was released 45 minutes ago, and threat intelligence indicates automated internet-wide scanning is already underway. Public proof-of-concept exploit code is circulating online.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** How do you immediately determine every internet-facing and internal `[District name]` server running `[Web Server Software Y]`? What initial severity (`SEV-1` to `SEV-4`) do you assign?
- **CIO / IT Director:** Who has emergency change-control authority to take public-facing servers offline or patch them mid-day without waiting for a weekly change window?
- **Systems / Network Admins:** Do you have an up-to-date external attack-surface inventory, or do you need to scan your own public IP range and check hosted vendor portals right now?
- **Communications / PIO:** If IT must take the public district website or external portal down for 2 hours this afternoon, how do you notify families and staff?

#### Expected Actions
- Open [templates/incident-log.csv](../../templates/incident-log.csv) at **`SEV-2` (High)** due to active internet-wide exploitation of a critical vulnerability.
- Immediately audit all external IPs, reverse proxies, DMZ servers, and department-run web apps to compile a complete list of instances running `[Web Server Software Y]`.
- Authorize emergency change procedures using `[District name]`'s pre-approved [Emergency Patch Pre-Authorization Template](../../templates/emergency-patch-preauthorization.md) (or designated backup authority if the CIO is unreachable): snapshot/back up current server state and logs **before** patching, apply vendor-recommended WAF/firewall mitigations or temporarily block untrusted internet access where patching cannot happen within the hour.
- Alert PIO and Superintendent on potential brief downtime for public web services.

#### Facilitator Notes
Ask IT candidly: *"How confident are we that no school, athletics site, or facilities contractor spun up a separate public-facing web server that is not on our central inventory?"* If you want to test delegated authority under pressure, you can also drop the optional "Leader Is Unreachable" twist from [Scenario 02](02-districtwide-ransomware.md#optional-first-hour-inject-t-15-variant-leader-is-unreachable) here to confirm whether a designated backup is pre-authorized to patch or isolate public servers.

---

### Inject 2 (`T+15`): Unmanaged Legacy Server Found and Suspicious Web Logs Appear

**Scenario Update (Read Aloud):**  
At 1:35 PM, the asset sweep locates **three** internet-facing servers running vulnerable versions of `[Web Server Software Y]`:
1. The primary public district web portal (behind a web application firewall).
2. An external staff document-upload and file-transfer server used by HR and Facilities.
3. A forgotten legacy sub-domain server originally set up three years ago for summer registration that is still powered on, exposed directly to the internet, and sits on a semi-trusted VLAN with network routing access toward internal directory servers.

Reviewing web access logs on Server 2 and Server 3 reveals repeated HTTP POST requests matching the exact exploit URI pattern from the MS-ISAC advisory starting **six hours earlier at 7:20 AM**, returning HTTP `200 OK` responses.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** Patching alone will not evict an intruder who got `200 OK` six hours ago. What immediate containment and evidence-preservation actions must happen on Server 2 and Server 3 right now?
- **CIO / IT Director:** Do you escalate to **`SEV-1` (Critical)**? How do you apply Decision Tree 2 (taking systems offline) to Server 2 and Server 3 without tipping off or erasing attacker artifacts?
- **Systems / Network Admins:** How do you check whether Server 3 was used as a pivot point into internal district networks (firewall east-west logs, internal authentication logs, EDR alerts)?
- **Legal / Data Privacy Officer:** Server 2 is used by HR and Facilities for document uploads. What immediate questions do you ask IT to understand what sensitive files live on that server?

#### Expected Actions
- Escalate immediately to **`SEV-1` (Critical)** because active exploitation (`HTTP 200 OK` against the exploit path) occurred before patching.
- **Isolate Server 2 and Server 3 from both the internet and internal VLANs immediately** (network isolation/quarantine rather than wiping or rebooting), take forensic disk/VM snapshots and memory captures if supported, and export web, firewall, DNS, and authentication logs before rotation.
- Patch Server 1 only after verifying its logs show zero successful exploitation (or isolate and inspect it first if uncertain).
- Begin immediate **threat hunting** across Server 2, Server 3, and internal networks for web shells, newly created local/domain accounts, scheduled tasks, outbound command-and-control beacons, and credential dumping.
- Brief Superintendent and Legal Counsel; initiate `[Cyber insurer 24/7 hotline]` call to request panel IR firm support.

#### Facilitator Notes
Reinforce the core operational lesson of zero-day response: **patching closes the door, it does not check whether someone is already inside the house.**

---

### Inject 3 (`T+30`): Web Shell Discovered and Lateral Probing Detected

**Scenario Update (Read Aloud):**  
At 2:10 PM, threat hunting on the forensic copy of Server 3 (the legacy registration server) confirms a **newly dropped web shell** created at 7:24 AM and a downloaded network-enumeration script. Internal firewall and domain controller logs show that between 7:45 AM and 1:40 PM, Server 3 attempted SMB and LDAP queries against internal file servers and successfully authenticated to one internal service account (`svc_backup_read`) whose password was stored in a plaintext configuration file on Server 3.

#### Role-Specific Discussion Prompts
- **Cybersecurity Lead:** What immediate containment steps are needed for `svc_backup_read` and every system it touched between 7:45 AM and 1:40 PM?
- **CIO / IT Director:** What external partners (panel IR firm, MS-ISAC, CISA, state CISO, city/county IT peers) should receive the observed indicators of compromise (IOCs) right now?
- **Communications / PIO:** Families and staff notice the HR document portal and legacy registration link are offline and start asking questions. What holding update do you release?
- **Legal / Data Privacy Officer:** What evidence must be preserved to prove whether the compromised service account actually read or exfiltrated student or HR files?

#### Expected Actions
- Immediately disable `svc_backup_read`, rotate all credentials stored on or accessible from Server 2 and Server 3 (plus any shared local admin or service credentials), and audit every authentication event and file-access log generated by `svc_backup_read` since 7:20 AM.
- Deploy enhanced EDR / network detection rules across internal subnets looking for lateral movement, new services, or outbound data staging.
- Engage the cyber insurer's panel IR firm and breach counsel under legal direction; report confirmed active zero-day exploitation and IOCs to MS-ISAC and CISA ([cisa.gov/report](https://www.cisa.gov/report)) and consult counsel regarding FBI IC3 reporting ([ic3.gov](https://www.ic3.gov/)).
- PIO publishes a concise, counsel-reviewed maintenance/incident holding notice (see [templates/comms-templates.md](../../templates/comms-templates.md), grounded in [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) `RS.CO` and [SchoolSafety.gov Cybersecurity](https://www.schoolsafety.gov/cybersecurity)) explaining temporary portal downtime without revealing vulnerability details or unverified breach claims.

#### Facilitator Notes
Ask the team: *"Why did a three-year-old summer registration server have network visibility to internal domain controllers and file servers?"* Capture DMZ micro-segmentation and service-account hygiene directly in the incident log.

---

### Inject 4 (`T+45`): HR Upload Folder Scope and Coordinated Multi-Agency Alert

**Scenario Update (Read Aloud):**  
At 3:00 PM, the IR firm reports good news and a critical risk: forensic triage on Server 2 (HR/Facilities upload portal) shows that the exploit attempt **crashed the web process before executing**, meaning Server 2 was **not** compromised. On Server 3, however, `svc_backup_read` had read-only access to an internal archive folder containing **applicant resumes and background-check PDFs for 90 job candidates**; outbound firewall logs show a 180 MB encrypted transfer from Server 3 to an unfamiliar overseas IP at 11:15 AM. Meanwhile, your city IT director calls to ask if `[District name]` is seeing active exploitation of `[Web Server Software Y]` because the city's public portal runs the same software.

#### Role-Specific Discussion Prompts
- **CIO / IT Director & Cybersecurity Lead:** What sanitized threat indicators (IPs, exploit paths, web shell hashes) can you share right now with city/county IT and your state CISO while protecting district confidentiality and legal privilege?
- **Legal / Data Privacy Officer:** How does the 180 MB outbound transfer from a server holding applicant background-check documents affect your statutory review and breach counsel actions?
- **Superintendent / Cabinet:** How do you keep Board leadership informed while forensic verification of the 180 MB transfer continues?

#### Expected Actions
- Share actionable, sanitized technical indicators (attacker source IPs, exploit URI signatures, web shell hashes, without sharing `[District name]` PII or confidential forensic reports) with city/county IT peers, state CISO, MS-ISAC, and CISA to help prevent peer compromises (see [Multi-Agency Coordination](../multi-agency-coordination.md)).
- Legal Counsel and breach counsel review exact contents of the archive folder and outbound transfer logs to determine applicable state breach notification obligations for affected job applicants (**confirming all determinations with counsel**).
- Keep Server 3 permanently quarantined (do not return a compromised legacy server to production); plan clean decommissioning after forensic imaging is complete.

#### Facilitator Notes
Notice how quickly sharing sanitized IOCs with neighboring municipal IT and MS-ISAC can protect an entire region on the same afternoon.

---

### Inject 5 (`T+60`): Clean Rebuild, Decommissioning, and Long-Term Hardening

**Scenario Update (Read Aloud):**  
Simulated Day 3: Server 1 (public portal) and Server 2 (HR/Facilities upload server) have been patched, verified clean by the IR firm, and returned to service with strict WAF rules. Server 3 has been forensically imaged and permanently decommissioned. All service accounts exposed on Server 3 have been rotated, and internal threat hunting shows zero remaining persistence.

#### Role-Specific Discussion Prompts
- **CIO / IT Director & Systems Admins:** What process prevents forgotten or legacy public-facing servers from lingering unpatched in the future (for example, quarterly external attack-surface scans, automated decommissioning checklists, and strict DMZ isolation)?
- **Cybersecurity Lead:** How do you verify your emergency patching SLA (for example, critical actively exploited vulnerabilities patched or mitigated within 24 to 48 hours)?
- **Communications / PIO & Legal:** What final operational update closes the loop with staff, and what legal follow-up remains for the 90 affected job applicants if exfiltration is confirmed?

#### Expected Actions
- Establish or tighten an external asset inventory and recurring external vulnerability scan schedule (`ID.AM`, `ID.RA`), aligned with [K12 SIX Essentials](https://www.k12six.org/essentials-series) and [CISA Protecting Our Future](https://www.cisa.gov/topics/cybersecurity-best-practices/K12cybersecurity/protecting-our-future-cybersecurity-k12).
- Enforce DMZ network segmentation preventing public-facing servers from initiating connections to internal directory or file servers (`PR.IR`, `PR.PS`).
- Eliminate plaintext service-account passwords in web configuration files and enforce least-privilege access (`PR.AA`).
- Publish the After-Action Report and Improvement Plan within 10 business days and file it as CoSN CCRE Cybersecurity Rubric evidence.

---

### Optional Inject 6 (`T+75`, for 90-Minute Sessions): Second Patch Bypass Issued

**Scenario Update (Read Aloud):**  
Forty-eight hours later, the vendor announces that its first emergency patch was incomplete and releases Patch v2.0.

#### Role-Specific Discussion Prompts
- **CIO & Cybersecurity Lead:** How does your team stay subscribed to follow-up CISA/MS-ISAC advisories and avoid "patch-and-forget" fatigue after an initial sprint?

#### Expected Actions
- Assign explicit ownership to monitor vendor and CISA/MS-ISAC follow-up bulletins for 14 days after any zero-day event, verify patch levels across all hosts again, and keep enhanced logging active.

---

## Hotwash Debrief Questions

Use the final 10 to 15 minutes to capture immediate observations for [templates/after-action-report.md](../../templates/after-action-report.md):

1. How fast could `[District name]` list every single internet-facing server, appliance, and hosted portal we own today?
2. Who can authorize taking a public-facing service offline during the school day within 15 minutes of a zero-day advisory?
3. Did our team remember to hunt for prior exploitation (web shells, rogue accounts, outbound transfers) rather than only applying the patch?
4. Are our DMZ/public servers strictly segmented so a compromised web server cannot reach internal file servers or domain controllers?
5. Which three 30-day fixes from today will we track in our Improvement Plan and use as CoSN CCRE evidence?

## Linked Templates

- [Incident Log CSV](../../templates/incident-log.csv)
- [Tabletop Readiness Checklist CSV](../../templates/tabletop-readiness-checklist.csv)
- [After-Action Report and Improvement Plan](../../templates/after-action-report.md)
- [Communications Templates](../../templates/comms-templates.md)
- [Contact Roster CSV](../../templates/contact-roster.csv)
- [Emergency Patch Pre-Authorization Template](../../templates/emergency-patch-preauthorization.md) | [Printable PDF](../../printables/emergency-patch-preauthorization.pdf)
