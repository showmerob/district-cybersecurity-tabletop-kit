# Multi-Agency Coordination Guide

The worst time to exchange business cards with your city IT director, state CISO, CISA regional staff, National Guard cyber unit, or FBI field office is at 6:00 AM during a ransomware attack. Strong K-12 cyber resilience depends on **standing pre-incident relationships** and **joint tabletop exercises** built during calm weeks so public-sector partners already know your district's people, escalation paths, and sharing boundaries before an emergency strikes.

This guide aligns with **NIST CSF 2.0 (`GV.OC`, `GV.RR`, `GV.SC`, `ID.RA`, `RS.CO`)**, **NIST SP 800-61 Rev. 3**, **NIST SP 800-84**, and **CISA's *Protecting Our Future*** K-12 partnership model.

> **District-neutral design note:** Replace generic partner labels below with your own local, regional, and state contacts in [templates/contact-roster.csv](../templates/contact-roster.csv). Never store confidential partner direct-dial numbers or internal network details in public repositories.

## Standing Partner Ecosystem

Every school district sits inside a broader public-sector defense community. Building lightweight, standing touchpoints with these seven partner groups multiplies a district's capacity at zero or low cost:

| Partner Group | What They Bring Before an Incident | What They Bring During an Incident | How to Start the Relationship |
| :--- | :--- | :--- | :--- |
| **City and County IT Teams** | Shared local threat alerts, peer tabletops, lessons from municipal networks, potential mutual-aid hardware (clean laptops, hotspots, command space). | Rapid indicator sharing when local public agencies are targeted together; practical operational backup and peer surge advice. | Propose a quarterly 60-minute intergovernmental IT coffee or working group uniting your district, your city IT team, your county IT team, and neighboring school districts. |
| **State CISO or State IT Agency** | State-level threat advisories, K-12 cybersecurity grant or shared-service programs, alignment with state reporting portals and state emergency management. | Statewide visibility across affected districts, escalation to state emergency operations, coordination of state-authorized cyber response resources. | Register your CIO / Cybersecurity Lead on your state CISO or state education agency security distribution list and invite a liaison to observe an annual tabletop. |
| **National Guard Cyber Units** | Defensive cyber outreach, vulnerability or architecture assessments (where offered through state channels), joint tabletop facilitation, and authorized red-team or blue-team training exercises. | State-authorized emergency cyber response surge (activated through your state emergency management agency and Governor's office channels, never by informal direct dispatch). | Coordinate through your state IT agency, state CISO, or state emergency management office to learn how your state's National Guard cyber units partner with public K-12 districts for outreach and joint exercises. |
| **MS-ISAC (Multi-State Information Sharing and Analysis Center)** | Free membership for U.S. public K-12 school districts ([cisecurity.org/ms-isac](https://www.cisecurity.org/ms-isac)), threat advisories, malicious domain alerts, and K-12 peer working groups. | 24/7 Security Operations Center (SOC) incident triage guidance, malware analysis support, and sector-wide IOC alerts. | Enroll `[District name]` before an incident, verify authorized contacts annually, and keep the MS-ISAC 24/7 SOC number printed in your offline binder. |
| **CISA Regional Staff** | Free regional Cybersecurity Advisors (CSAs), K-12 guidance ([CISA K-12 Hub](https://www.cisa.gov/topics/cybersecurity-best-practices/K12cybersecurity)), vulnerability scanning services, and CISA Tabletop Exercise Packages ([CTEP](https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages)). | Technical coordination, adversary TTP correlation across K-12 targets, voluntary incident intake via [cisa.gov/report](https://www.cisa.gov/report), and `#StopRansomware` guidance. | Contact your CISA regional office to meet your regional Cybersecurity Advisor and invite them to co-facilitate or observe a district or regional tabletop. |
| **FBI Field Office and Local Law Enforcement** | Pre-incident cyber liaison introduction, briefing on current K-12 ransomware/BEC trends, clarity on evidence preservation expectations. | Criminal investigation, potential access to known ransomware decryptors, deconfliction during extortion threats, and official reporting via [ic3.gov](https://www.ic3.gov/) and local police. | Schedule a 30-minute introductory meeting with your local police department liaison and regional FBI cyber squad outreach contact alongside your Superintendent and Legal Counsel. |
| **Cyber Insurance Carrier (and Panel Partners)** | Pre-approved panel list of breach counsel and incident response firms, policy notice requirements, and underwriting readiness feedback. | Immediate 24/7 claim activation, panel breach counsel under legal privilege, panel forensic IR firm, and coverage for response and notification costs per policy terms. | Review your cyber policy annually with Finance and Legal; confirm whether carrier approval is required **before** calling an IR firm, and confirm panel firm contact details before renewal. |

## Standing Intergovernmental Working Group Model

Many resilient communities form a simple, low-bureaucracy **intergovernmental cybersecurity working group** bringing together your school district IT leadership, your city IT team, your county IT team, neighboring districts, and periodic guests from your state CISO office, CISA regional staff, and state National Guard cyber outreach units.

- **Meeting rhythm (Kit default, set locally):** Meet quarterly for 60 to 90 minutes, rotating host locations across district, city, and county offices.
- **Standard agenda:** (1) 15-minute threat and phishing trend roundtable (sanitized indicators only), (2) 20-minute deep dive on one shared topic (such as MFA hardening, immutable backups, or third-party vendor risk), (3) 15-minute review of upcoming joint tabletop dates or mutual-aid logistics, and (4) contact roster verification.
- **Trust rule:** Follow a clear sharing rule (such as Traffic Light Protocol, TLP) so peers can discuss lessons learned candidly without fear of unauthorized public disclosure.

## Contact Roster Template

Maintain one unified internal and external contact roster in [templates/contact-roster.csv](../templates/contact-roster.csv) and store printed copies offline. Include:

- **Internal core team:** Primary and backup names, roles, work phones, mobile phones, and out-of-band contact methods for all seven district roles.
- **Cyber insurance & panel:** Carrier name, policy number, policy effective dates, 24/7 breach hotline, pre-approved breach counsel, and pre-approved IR firm.
- **Public-sector & law enforcement:** City IT lead, county IT lead, neighboring district peer CIO, state CISO / state IT agency, state emergency management / National Guard liaison channel, MS-ISAC 24/7 SOC, CISA regional Cybersecurity Advisor, local police non-emergency/cyber liaison, and regional FBI field office cyber desk.
- **Critical vendors:** Internet service provider (ISP), identity provider support, SIS vendor security contact, payroll/bank fraud desk, and backup mass-notification provider.

## Information-Sharing Agreement and MOU Checklist

Before sharing sensitive telemetry, borrowing mutual-aid equipment, or hosting hands-on technical exercises with outside agencies, review these items with `[District name]` legal counsel:

- [ ] **Scope and purpose:** Clearly state whether the agreement covers routine threat-indicator sharing, joint tabletop exercises, mutual-aid equipment lending, or emergency surge support.
- [ ] **Data boundaries and student privacy:** Explicitly prohibit sharing raw student personally identifiable information (PII) or FERPA-protected education records unless strictly authorized by law and counsel. Limit routine cyber threat sharing to sanitized technical indicators (IPs, domains, file hashes, attack patterns).
- [ ] **Information handling and TLP markings:** Define how shared alerts and exercise observations are labeled (for example, TLP:RED, TLP:AMBER, TLP:GREEN, TLP:CLEAR) and who may view them.
- [ ] **Public records and confidentiality review:** Confirm with legal counsel how your state's public records / open-meetings laws treat cybersecurity vulnerability records, exercise after-action reports, and intergovernmental communications.
- [ ] **Liability, insurance, and cost terms:** Clarify that voluntary tabletop participation and threat sharing are no-cost, and define responsibility for any loaned mutual-aid equipment (such as laptops or hotspots).
- [ ] **Points of contact and annual review:** Name organizational roles (not just individual people) as points of contact and set an annual review date.

> **Not legal advice:** Have `[District name]` legal counsel draft or approve any Memorandum of Understanding (MOU), mutual-aid agreement, or non-disclosure agreement before execution.

## Joint Exercise Planning Timeline

Running a multi-agency tabletop (for example, inviting city/county IT, your state CISO liaison, CISA regional staff, and local law enforcement) takes **8 to 10 weeks** of light, structured preparation so partner calendars align cleanly.

```mermaid
flowchart LR
    W8["Weeks -10 to -8<br/>Align Partners & Date<br/>Confirm participating agencies,<br/>scope, and host location"]
    W6["Weeks -6 to -5<br/>Pick Scenario & Roles<br/>Select kit scenario, name<br/>Facilitator, Scribe & Evaluators"]
    W4["Weeks -4 to -3<br/>Tailor Injects & Sharing<br/>Add partner escalation injects;<br/>confirm TLP & MOU/guest rules"]
    W2["Weeks -2 to -1<br/>Dry Run & Packets<br/>Verify audio/room, print role<br/>cards & sanitized rosters"]
    W0["Exercise Day<br/>60 to 90 min Drill +<br/>15 min Joint Hotwash"]
    W2P["Days +1 to +14<br/>Joint AAR & Evidence<br/>Share sanitized AAR/IP;<br/>update rosters & CCRE CR"]

    W8 --> W6 --> W4 --> W2 --> W0 --> W2P

    classDef navy fill:#0B1F3A,stroke:#071529,color:#FFFFFF
    classDef teal fill:#0E7490,stroke:#0B5D73,color:#FFFFFF
    classDef alert fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    classDef green fill:#166534,stroke:#14532D,color:#FFFFFF
    class W8,W6,W4,W2 navy
    class W0 alert
    class W2P green
```

*Diagram description: A six-milestone horizontal timeline for planning a multi-agency tabletop exercise. Weeks -10 to -8 align partners, scope, and host location. Weeks -6 to -5 select the scenario and name the Facilitator, Scribe, and Evaluators. Weeks -4 to -3 tailor injects for partner escalations and confirm TLP and guest sharing rules. Weeks -2 to -1 conduct a dry run and print role cards and sanitized rosters. Exercise Day runs the 60 to 90 minute drill plus a 15-minute joint hotwash. Days +1 to +14 produce a sanitized joint After-Action Report and Improvement Plan, update rosters, and file CoSN CCRE evidence.*

| Milestone | Lead Role(s) | Key Deliverables |
| :--- | :--- | :--- |
| **Weeks -10 to -8** | CIO / IT Director & Partner Liaison | Confirm participating agencies, exercise date, room/virtual bridge, and top 3 joint objectives (such as cross-agency IOC sharing or mutual-aid handoffs). |
| **Weeks -6 to -5** | Facilitator & CIO | Select a base scenario from [docs/scenarios/index.md](scenarios/index.md) (Scenarios 02 and 04 work especially well for multi-agency drills) and confirm Facilitator, Note Taker, and neutral Evaluator. |
| **Weeks -4 to -3** | Facilitator, Legal & Partners | Add 1 or 2 partner-specific discussion prompts at `T+30` and `T+45`; confirm TLP handling rules so guests know nothing sensitive leaves the room. |
| **Weeks -2 to -1** | Facilitator & Scribe | Hold a 30-minute facilitator/partner walkthrough; print packets and verify participant roster. |
| **Exercise Day** | All Roles + Guests | Read no-fault ground rules and TLP handling rules; conduct timed injects; hold 15-minute joint hotwash capturing cross-agency friction points. |
| **Days +1 to +14** | Facilitator, CIO & Evaluators | Distribute sanitized [After-Action Report](../templates/after-action-report.md); update [templates/contact-roster.csv](../templates/contact-roster.csv); archive district copy as CoSN CCRE evidence. |

## How to Invite a Red Team or Exercise Partner

Once a district has mastered discussion-based tabletops, inviting a trusted public-sector exercise partner, a state National Guard cyber or red-team unit (through state channels), or an authorized third-party assessor can test real detection and response workflows safely.

### Two Ways to Engage a Red Team or Exercise Partner

1. **Discussion-based adversary advisor (Lowest Risk, High Value):** Invite a National Guard cyber specialist, CISA regional advisor, or trusted peer security engineer to sit in your tabletop as an **Adversary Observer** or **Evaluator**. They do not touch your live network; instead, they sharpen realistic injects and explain how real attackers pivot after initial access.
2. **Authorized technical / purple-team exercise (Requires Formal Controls):** Engage an authorized state, National Guard, or vetted commercial red-team partner to execute tightly scoped, pre-approved technical simulations alongside your defenders (blue team).

### Mandatory Safeguards Before Any Live Technical or Red-Team Exercise

- [ ] **Written Rules of Engagement (ROE):** Define exact in-scope IP ranges/systems, explicit **out-of-scope systems** (such as life-safety, 911 phones, HVAC, bell/PA, student health records, and live state-testing platforms), permitted techniques, and testing windows (never during major state testing or payroll cutoff windows).
- [ ] **Executive and legal sign-off:** Obtain written authorization signed by the Superintendent, CIO, and Legal Counsel before any packet is sent.
- [ ] **Trusted "White Cell" and deconfliction:** Name one internal coordinator who knows the exact exercise schedule and source IPs so real-world alerts are never confused with exercise traffic, and notify your managed SOC / MS-ISAC in advance if needed.
- [ ] **Immediate "stop-work" authority:** Establish a 24/7 phone number and explicit stop phrase so `[District name]` can halt testing within minutes if an unexpected outage or real-world incident occurs.
- [ ] **Mandatory debrief and remediation handoff:** Require a plain-language executive summary, prioritized technical findings mapped to NIST CSF 2.0, and a joint blue-team/red-team debrief so internal IT learns how to detect each technique going forward.

## Related Resources

- [Contact Roster CSV](../templates/contact-roster.csv)
- [Facilitator Guide](scenarios/facilitator-guide.md)
- [Incident Response Playbook](incident-response-playbook.md)
- [Standards Alignment Crosswalk](standards-alignment.md)
- [Sources and Attribution](sources.md)
