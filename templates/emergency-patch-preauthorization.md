# Emergency Security Patching Pre-Authorization Template

This one-page pre-authorization template is designed to be reviewed and **signed ahead of time by the Superintendent** so `[District name]` IT leadership - or a named designated backup - can install urgent security updates and authorize brief service interruptions outside normal maintenance windows without waiting for additional executive approval.

It is grounded in **NIST CSF 2.0 (`GV.PO`, `GV.RR`, `PR.PS`, `RS.MA`, `RS.MI`)**, **NIST SP 800-61 Rev. 3**, and CoSN's December 2026 brief, *[When Cybersecurity Maintenance Takes Priority Over Scheduled Maintenance: What District Leaders Need to Know](https://www.cosn.org/wp-content/uploads/2026/12/When-Cybersecurity-Maintenance-Takes-Priority-Over-Scheduled-Maintenance.pdf)*.

> **Why advance authorization matters:** According to CVE data cited in CoSN's December 2026 brief, 48,150 vulnerabilities were publicly disclosed in 2025, compared with more than 119,000 through December 16, 2026, and attackers now exploit newly disclosed flaws within minutes to hours. Waiting for a scheduled maintenance window or multi-step approval chain leaves district systems exposed during the narrow window when emergency patching can prevent an intrusion.

> **Print and sign offline:** Use the companion [Emergency Patch Pre-Authorization One-Pager (Printable HTML)](../printables/emergency-patch-preauthorization.html) | [PDF](../printables/emergency-patch-preauthorization.pdf) to capture advance signatures and keep a signed copy in `[District name]`'s offline incident response binder alongside [templates/contact-roster.csv](contact-roster.csv).

---

## 1. Document Control

| Field | Local Entry |
| :--- | :--- |
| **District** | `[District name]` |
| **Effective Date** | `[YYYY-MM-DD]` |
| **Review / Expiration Date (Kit default: annual)** | `[YYYY-MM-DD]` |
| **Related Policy / Playbook Reference** | `[District IT Security / Change Management Policy & Incident Response Playbook]` |

## 2. Purpose

This standing pre-authorization grants `[District name]` IT leadership and a named designated backup advance authority to deploy emergency security patches, apply vendor-recommended mitigations, and authorize necessary short service interruptions outside scheduled maintenance windows when immediate action is required to protect district networks, campuses, and student or staff data.

## 3. Scope of Qualifying Emergency Updates

This pre-authorization applies to urgent security remediation across district-managed systems (including internet-facing portals and web servers, identity providers and single sign-on, VPN and remote access gateways, firewalls and network edge appliances, domain controllers, student information and ERP/payroll servers, backup systems, and critical endpoints) when one or more of the following conditions exist:

- **Active exploitation:** A vulnerability is confirmed or credibly reported as actively exploited in the wild (for example, listed in a CISA, MS-ISAC, or vendor urgent security advisory).
- **Critical exposure with rapid exploit window:** A critical or high-severity vulnerability affects an internet-facing or core identity/infrastructure service where public exploit code is available or automated scanning is underway.
- **Vendor emergency release:** A vendor issues an out-of-band or emergency security patch, configuration workaround, or temporary service-restriction guidance that cannot safely wait for the next regular maintenance window.

## 4. Authorized Personnel (Primary and Designated Backup)

Consistent with CoSN guidance that IT leadership or a designated backup should hold pre-approved authority to act when immediate action is needed, `[District name]` assigns the following named designees:

| Role | Name & Title | Out-of-Band Cell / Backup Contact |
| :--- | :--- | :--- |
| **Primary Authority (IT Leadership / CIO / IT Director)** | `[Name, Title]` | `[Cell # / Backup Email]` |
| **Designated Backup (Authorized When Primary Is Unreachable or Unavailable)** | `[Name, Title]` | `[Cell # / Backup Email]` |

> **Pair with isolation authority:** Confirm that the designated backup above aligns with [Role Card 8: Pre-Named Isolation Authority (Designated Backup)](../docs/role-cards.md) and the [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit](../printables/pre-tabletop-contact-audit.html) so emergency patching and emergency network isolation have clear, written owners.

## 5. Pre-Authorized Actions

When qualifying conditions in Section 3 are met, the Primary Authority - or the Designated Backup if the Primary Authority is unreachable or unavailable - is pre-authorized to act **without waiting for additional executive approval** to:

1. Deploy emergency vendor security patches, firmware updates, or urgent mitigating controls (such as firewall, WAF, or access-restriction rules) outside normal maintenance windows.
2. Authorize necessary short service interruptions, controlled restarts, or temporary suspension of exposed portals to close the vulnerability safely.
3. Capture forensic logs, configuration snapshots, or system backups before patching whenever prior exploitation is suspected, and initiate threat hunting (remembering that patching closes the flaw but does not evict an intruder already inside).

## 6. Life-Safety, Essential Services Coordination, and Communication Expectations

Even during urgent security maintenance, student and staff safety come first:

- **Life-safety and essential services check first:** Before authorizing any restart or service interruption that could affect campus connectivity, coordinate with Facilities / Safety and affected building leaders to verify continuity or fallback for **phones and 911 calling, intercoms and bell/PA systems, exterior door access and security controls, emergency communications, and active state testing windows**.
- **Prompt stakeholder notification:** Notify the **Superintendent, Building Principals (for campus-facing impacts), and Communications / PIO** as soon as practicable - and ahead of any user-facing outage whenever timing allows - summarizing which systems are affected, expected interruption duration, fallback options, and confirmation once services return to normal.

## 7. Documentation and Emergency Patch Log

Every emergency patch or unscheduled security interruption executed under this pre-authorization must be logged within 24 hours (in the table below, [templates/incident-log.csv](incident-log.csv) if tied to an active incident, or `[District name]`'s change management log):

| Date / Time | Affected System(s) | CVE or Advisory ID | Reason / Urgency | Interruption (Duration & Impact) | Notified Parties | Logged / Verified By |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `[YYYY-MM-DD HH:MM]` | `[System / service]` | `[CVE / CISA / Vendor ID]` | `[Active exploit / critical flaw]` | `[e.g., 15 min portal restart]` | `[Supt, Principals, PIO]` | `[Name / Role]` |
| | | | | | | |
| | | | | | | |

## 8. Review Cadence

This pre-authorization shall be reviewed and re-signed **annually** (Kit default, set locally), and updated promptly whenever there is a change in the Superintendent, CIO / IT Director, or Designated Backup, or following any emergency patching event or tabletop after-action review.

## 9. Advance Signatures

By signing below ahead of an emergency, `[District name]` leadership authorizes the scope, safeguards, and communication duties documented in this template.

| Role | Printed Name & Title | Signature | Date |
| :--- | :--- | :--- | :--- |
| **Superintendent (Signed in Advance)** | `[Superintendent name]` | _____________________________ | `____ / ____ / ______` |
| **IT Leadership (CIO / IT Director)** | `[CIO / IT Director name]` | _____________________________ | `____ / ____ / ______` |
| **Designated Backup** | `[Designated backup name]` | _____________________________ | `____ / ____ / ______` |

---

*Attribution: Grounded in CoSN's December 2026 brief, [When Cybersecurity Maintenance Takes Priority Over Scheduled Maintenance: What District Leaders Need to Know](https://www.cosn.org/wp-content/uploads/2026/12/When-Cybersecurity-Maintenance-Takes-Priority-Over-Scheduled-Maintenance.pdf), NIST CSF 2.0, and NIST SP 800-61 Rev. 3. Not legal advice; adapt to `[District name]` board policy and change-management procedures.*
