# Standards Alignment Crosswalk

This kit is built on established federal cybersecurity standards and K-12 education readiness frameworks so district teams can use one common vocabulary with superintendents, school boards, insurers, auditors, and public-sector partners.

Every kit document, tabletop scenario, role card, template, and printable is mapped below to six core references:

- **NIST Cybersecurity Framework (CSF) 2.0** (NIST CSWP 29, February 2024)
- **NIST SP 800-61 Rev. 3** (*Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*, April 2025)
- **NIST SP 800-84** (*Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities*, 2006)
- **CoSN Cybersecurity Readiness for Education (CCRE)** and the **Cybersecurity Rubric (CR) for Education**
- **K12 SIX K-12 Cybersecurity Essentials Series**
- **CISA Tabletop Exercise Packages (CTEP)**

> **Attribution and accuracy note:** All NIST CSF 2.0 Function and Category identifiers below are verified directly against [NIST CSWP 29](https://www.nist.gov/cyberframework). Because the CoSN Cybersecurity Rubric (CR) is aligned to the NIST Cybersecurity Framework, this crosswalk maps each kit component to the verified NIST CSF 2.0 Functions and Categories and to CoSN's three CCRE readiness roadmap stages rather than duplicating proprietary rubric item numbers.

> **State policy context:** For a companion view of how states approach K-12 cybersecurity policy, see the [50-state K-12 research dashboard](https://showmerob.com/research/) (K-12 Cybersecurity Floor topic), which offers monthly archive snapshots, side-by-side state comparisons, and links to primary state sources. The December 2026 archive records 5 states under the K-12 Cybersecurity Floor topic. As a recent state policy example, Nebraska's LB937 (passed 49-0 on April 10, 2026, incorporating LB599's K-12 Education Cybersecurity Act provisions) creates a coordinating council, requires the Nebraska Department of Education to purchase or develop a standardized cybersecurity readiness assessment, and authorizes up to $250,000 in state lottery funds to support the effort (see [Sources and Attribution](sources.md)). Documented tabletop exercises and after-action reports help districts build readiness evidence aligned to state and national assessment initiatives.

## How NIST SP 800-61 Rev. 3 Shifts Incident Response to CSF 2.0 Functions

In April 2025, NIST finalized **SP 800-61 Rev. 3**, superseding Rev. 2. Rather than treating incident response as a standalone four-phase loop separated from daily security operations, SP 800-61 Rev. 3 organizes incident response recommendations directly as a **CSF 2.0 Community Profile** across all six CSF 2.0 Functions:

- **Govern (`GV`), Identify (`ID`), and Protect (`PR`)** cover prevention, preparation, risk reduction, and continuous improvement based on lessons learned.
- **Detect (`DE`), Respond (`RS`), and Recover (`RC`)** cover discovering, analyzing, prioritizing, containing, eradicating, communicating about, and recovering from cybersecurity incidents.
- **Identify Improvement (`ID.IM`)** connects active response and post-incident review back into ongoing governance, training, and technical controls.

```mermaid
flowchart LR
    subgraph PREP["Preparation & Continuous Improvement"]
        GV["Govern (GV)<br/>Roles, policy, supply chain"]
        ID["Identify (ID)<br/>Assets, risk, ID.IM lessons"]
        PR["Protect (PR)<br/>Access, training, resilience"]
    end

    subgraph IR["Active Incident Response"]
        DE["Detect (DE)<br/>Monitoring & event analysis"]
        RS["Respond (RS)<br/>Manage, analyze, comms, mitigate"]
        RC["Recover (RC)<br/>Recovery plan & comms"]
    end

    GV --> DE
    ID --> DE
    PR --> DE
    DE --> RS
    RS --> RC
    RC -->|"Hotwash, AAR & Improvement Plan (ID.IM)"| ID

    classDef navy fill:#0B1F3A,stroke:#071529,color:#FFFFFF
    classDef teal fill:#0E7490,stroke:#0B5D73,color:#FFFFFF
    classDef alert fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    class GV,ID,PR navy
    class DE,RC teal
    class RS alert
```

*Diagram description: A horizontal flow showing how NIST SP 800-61 Rev. 3 maps incident response to NIST CSF 2.0 Functions. The left group shows Preparation and Continuous Improvement across Govern (GV), Identify (ID), and Protect (PR). Those feed into Active Incident Response on the right across Detect (DE), Respond (RS), and Recover (RC). A feedback arrow from Recover returns to Identify (ID.IM) through hotwash debriefs, after-action reports, and improvement plans.*

NIST SP 800-61 Rev. 3 Table 1 maps the previous Rev. 2 incident response life cycle phases directly to CSF 2.0 Functions:

| Previous SP 800-61 Rev. 2 Phase | Corresponding CSF 2.0 Functions in SP 800-61 Rev. 3 | Primary Kit Resources |
| :--- | :--- | :--- |
| **Preparation** | **Govern (`GV`)**, **Identify (`ID`, all Categories)**, **Protect (`PR`)** | [Standards Alignment](standards-alignment.md), [Role Cards](role-cards.md), [Multi-Agency Coordination](multi-agency-coordination.md), [Facilitator Guide](scenarios/facilitator-guide.md), [Contact Roster](../templates/contact-roster.csv), [Readiness Checklist](../templates/tabletop-readiness-checklist.csv) |
| **Detection and Analysis** | **Detect (`DE`)**, **Identify (`ID.IM` Improvement)** | [Incident Response Playbook](incident-response-playbook.md), [Incident Log](../templates/incident-log.csv), Scenarios 01 to 05 |
| **Containment, Eradication, and Recovery** | **Respond (`RS`)**, **Recover (`RC`)**, **Identify (`ID.IM` Improvement)** | [Incident Response Playbook](incident-response-playbook.md), [Role Cards](role-cards.md), [Communications Templates](../templates/comms-templates.md), [First-Hour One-Pager](../printables/first-hour-incident-response.html), Scenarios 01 to 05 |
| **Post-Incident Activity** | **Identify (`ID.IM` Improvement)** | [Facilitator Guide (Hotwash and AAR)](scenarios/facilitator-guide.md), [After-Action Report Template](../templates/after-action-report.md), CoSN CCRE CR evidence updates |

## Using CoSN CCRE and Tabletop Evidence Together

The **Cybersecurity Rubric (CR) for Education** is a free K-12 self-assessment framework originally developed by ClassLink and a coalition of education organizations through the Cybersecurity Coalition for Education (CC4E) and available since 2023. In June 2026, the CC4E work transitioned to CoSN (the Consortium for School Networking) and became part of CoSN's **Cybersecurity Readiness for Education (CCRE)** initiative.

The CR is aligned with the NIST Cybersecurity Framework, based on a maturity model, and available in Google Sheets (recommended), Excel, PDF, and the AI-enabled CR Sidekick (Google Sheets). CoSN frames readiness as **"a cycle of assessing, prioritizing, building capacity, implementing, and improving"** organized into three roadmap stages:

1. **Build Your Foundation:** Use the CCRE Cybersecurity Rubric and CR Sidekick to assess current maturity, identify gaps, and build a prioritized readiness roadmap.
2. **Strengthen Your Team:** Build capacity through professional learning, targeted training, practical tools, authentication strategies, third-party risk assessment, and learning alongside other K-12 practitioners.
3. **Lead with Resilience:** Treat policy, governance, funding, advocacy, incident response, recovery, and continuous improvement as core organizational leadership responsibilities.

### Recommended Four-Step Evidence Workflow

CoSN guidance instructs districts to gather existing documentation (such as policies, training records, and access controls) and **"only mark levels supported by evidence."** This kit helps districts produce concrete, auditable evidence rather than relying on optimistic assumptions:

1. **Assess honestly first:** Complete your baseline self-assessment in the [CoSN Cybersecurity Rubric (CR)](https://www.cosn.org/tools-and-resources/resource/download-the-cybersecurity-rubric-cr-for-education/) using existing written evidence. Mark any untested incident response or recovery capability conservatively.
2. **Select a tabletop targeting your top gaps:** Pick one of the five scenarios in [docs/scenarios/index.md](scenarios/index.md) that exercises the specific CSF 2.0 functions where your CR self-assessment showed lower maturity (for example, Scenario 01 for authentication and account takeover, Scenario 02 for ransomware recovery and executive decisions, Scenario 03 for third-party vendor breaches, Scenario 04 for vulnerability triage, or Scenario 05 for AI-accelerated automated intrusions and compressed first-hour decisions).
3. **Run the exercise and capture artifacts:** Use [templates/incident-log.csv](../templates/incident-log.csv) and [templates/tabletop-readiness-checklist.csv](../templates/tabletop-readiness-checklist.csv) during the exercise, then finalize [templates/after-action-report.md](../templates/after-action-report.md) within 10 business days.
4. **Update CR maturity ratings with documented evidence:** File the dated participant sign-in sheet, completed incident log, after-action report, improvement plan, and revised playbook or contact roster together. Only raise a CR maturity rating after an exercise demonstrates the capability or after improvement plan actions have been implemented and verified.

> **Note on individual CCRE recognition:** CoSN also offers an individual CCRE designation, earned by passing the official assessment with 85% or higher after completing the "Learn how to use the Cybersecurity Rubric (CR)" course ([Become a CCRE](https://www.cosn.org/become-a-ccre/)).

## Complete Kit Component Crosswalk

Every deliverable in this repository is mapped below across all six standards and frameworks.

| Kit Component | NIST CSF 2.0 Functions & Verified Categories | NIST SP 800-61 Rev. 3 Alignment | NIST SP 800-84 Alignment | CoSN CCRE Roadmap Stage | K12 SIX Essentials & CISA CTEP Alignment |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Incident Response Playbook](incident-response-playbook.md)** | `GV.PO`, `GV.RR`, `DE.AE`, `RS.MA`, `RS.AN`, `RS.CO`, `RS.MI`, `RC.RP`, `RC.CO`, `ID.IM` | Core CSF 2.0 Community Profile operational guide (event vs. incident triage, containment, eradication, recovery, comms, lessons learned) | Reference plan tested during tabletop exercises | Stage 3: Lead with Resilience (and Stage 1 baseline plan) | K12 SIX incident response planning; CISA CTEP core response playbook reference; CISA/MS-ISAC `#StopRansomware` guidance |
| **[Role Cards](role-cards.md)** | `GV.RR`, `GV.OC`, `RS.MA`, `RS.CO`, `RS.MI`, `RC.CO` | Section 2.2 incident response roles and responsibilities (leadership, handlers, IT, legal, public affairs, operations, and pre-named isolation backup) | Participant role definitions for exercise conduct | Stage 2: Strengthen Your Team; Stage 3: Lead with Resilience | K12 SIX governance and leadership accountability; CoSN December 2026 pre-approved backup authority guidance; CISA CTEP participant role packets |
| **[Standards Alignment](standards-alignment.md)** | `GV.OC`, `GV.RM`, `GV.OV`, `ID.IM` | Table 1 lifecycle mapping from Rev. 2 phases to CSF 2.0 Functions | Connects exercise evaluation to organizational risk management | Stage 1: Build Your Foundation; Stage 3: Lead with Resilience | Crosswalks K12 SIX Essentials and CISA CTEP into a single K-12 governance map |
| **[Multi-Agency Coordination](multi-agency-coordination.md)** | `GV.OC`, `GV.RR`, `GV.SC`, `ID.RA`, `RS.CO`, `RC.CO` | Coordination with external parties, law enforcement, CSIRTs/ISACs, insurers, and contracted handlers | Multi-organization exercise planning, control, and rules of engagement | Stage 2: Strengthen Your Team; Stage 3: Lead with Resilience | CISA K-12 partnership model ("Protecting Our Future"); MS-ISAC and CISA CTEP joint exercise collaboration |
| **[Scenarios Hub](scenarios/index.md)** | `ID.IM`, `PR.AT`, `DE.AE`, `RS.MA`, `RC.RP` | Annual exercise cadence covering preparation, detection, response, and recovery | Program-level tabletop selection and progression planning | Stage 2: Strengthen Your Team | Mirrors CISA CTEP K-12 scenario library structure; supports K12 SIX annual exercise practices |
| **[Facilitator Guide](scenarios/facilitator-guide.md)** | `GV.RR`, `PR.AT`, `ID.IM` | Operationalizes continuous improvement (`ID.IM`) and workforce readiness (`PR.AT`) | Full tabletop lifecycle: planning, design, development, conduct, hotwash, AAR/IP | Stage 2: Strengthen Your Team; Stage 3: Lead with Resilience | Aligns with CISA CTEP facilitation methodology (facilitator, note taker, evaluator, blameless hotwash), NIST SP 800-50 Rev. 1 learning cadence, and UK NCSC blameless reporting culture |
| **[60-Minute Tabletop Facilitator Console](scenarios/facilitator-console.html)** | `PR.AT`, `RS.MA`, `ID.IM` | Supports timed first-hour rehearsal and structured post-exercise observation capture | Interactive live timer, timed inject release, and instant AAR note export | Stage 2: Strengthen Your Team; Stage 3: Lead with Resilience | Operationalizes CISA CTEP timed conduct and NIST SP 800-84 hotwash documentation in a zero-dependency browser tool |
| **[Scenario 01: Phishing and Account Takeover](scenarios/01-phishing-account-takeover.md)** | `PR.AA`, `PR.AT`, `DE.CM`, `DE.AE`, `RS.MA`, `RS.AN`, `RS.MI`, `RS.CO`, `ID.IM` | Identity/credential compromise triage, mailbox rule eradication, and internal communication | Ready-to-run timed tabletop (`T+0` to `T+75`) with role prompts and hotwash | Stage 2: Strengthen Your Team (authentication & staff training) | K12 SIX MFA and account protection essentials; CISA CTEP phishing/account compromise scenario pattern |
| **[Scenario 02: Districtwide Ransomware](scenarios/02-districtwide-ransomware.md)** | `GV.RR`, `PR.IR`, `PR.DS`, `DE.AE`, `RS.MA`, `RS.MI`, `RS.CO`, `RC.RP`, `RC.CO`, `ID.IM` | High-severity containment, offline isolation, backup recovery, external escalation, and ransom policy | Ready-to-run timed tabletop (`T+0` to `T+75`) testing executive and technical coordination | Stage 3: Lead with Resilience (incident response & recovery) | CISA/MS-ISAC `#StopRansomware` Ransomware Guide; K12 SIX backup and recovery essentials; CISA CTEP ransomware scenario |
| **[Scenario 03: Vendor Data Breach](scenarios/03-vendor-data-breach.md)** | `GV.OC`, `GV.SC`, `ID.AM`, `ID.RA`, `RS.AN`, `RS.CO`, `ID.IM` | Third-party / supply chain incident coordination (`GV.SC`), legal/privacy review, and stakeholder notification | Ready-to-run timed tabletop (`T+0` to `T+75`) for legal, privacy, IT, and comms | Stage 2: Strengthen Your Team (third-party risk); Stage 3: Lead with Resilience | K12 SIX third-party vendor security and student data privacy focus; CISA CTEP supply chain / data exposure pattern |
| **[Scenario 04: Public Server Zero-Day](scenarios/04-public-server-zero-day.md)** | `ID.AM`, `ID.RA`, `PR.PS`, `DE.CM`, `DE.AE`, `RS.AN`, `RS.MI`, `RC.RP`, `ID.IM` | Rapid vulnerability triage, emergency patching, threat hunting, and containment of active exploitation | Ready-to-run timed tabletop (`T+0` to `T+75`) testing patch management and hunting | Stage 1: Build Your Foundation (asset visibility); Stage 2: Strengthen Your Team | K12 SIX vulnerability and patch management essentials; CISA CTEP exploited vulnerability response pattern |
| **[Scenario 05: AI-Accelerated Automated Intrusion (ARTEX-Style Attack)](scenarios/05-ai-accelerated-intrusion.md)** | `ID.AM`, `PR.AA`, `PR.PS`, `DE.CM`, `DE.AE`, `RS.MA`, `RS.AN`, `RS.MI`, `RS.CO`, `RC.CO`, `ID.IM` | Detection of high-velocity automated reconnaissance, identity hardening and MFA, pre-authorized containment, and external escalation under compressed timelines | Ready-to-run timed tabletop (`T+0` to `T+75`) testing first 15 to 60 minute decisions against machine-speed attacks | Stage 1: Build Your Foundation (asset visibility); Stage 2: Strengthen Your Team (identity and detection) | FBI, Microsoft, CrowdStrike, Palo Alto Networks Unit 42, and UK NCSC reporting on ARTEX and agentic offensive frameworks; K12 SIX MFA and account protection essentials |
| **[Using This Kit with AI Assistants](using-with-ai-tools.md)** | `GV.PO`, `PR.AT`, `PR.DS`, `ID.IM` | Supports drafting and post-exercise synthesis while enforcing data protection boundaries | Accelerates scenario tailoring and anonymized AAR drafting | Stage 2: Strengthen Your Team | Supports safe K-12 operational tooling without exposing sensitive security or student data |
| **[Incident Log CSV](../templates/incident-log.csv)** | `DE.AE`, `RS.MA`, `RS.AN`, `ID.IM` | Chronological event, decision, action, and chain-of-custody tracking | Scribe/note taker documentation artifact during conduct | Stage 3: Lead with Resilience | Supports CISA/FBI/insurer evidence documentation and K12 SIX incident tracking |
| **[After-Action Report Template](../templates/after-action-report.md)** | `ID.IM`, `GV.OV`, `GV.RM` | Post-incident lessons learned and improvement tracking (`ID.IM`) | Core NIST SP 800-84 AAR and Improvement Plan deliverable | Stage 1: Build Your Foundation (CR evidence); Stage 3: Lead with Resilience | Mirrors CISA CTEP AAR/IP structure and feeds next CCRE CR self-assessment cycle |
| **[Tabletop Readiness Checklist CSV](../templates/tabletop-readiness-checklist.csv)** | `GV.RR`, `GV.PO`, `GV.SC`, `ID.AM`, `PR.AA`, `PR.IR`, `DE.CM`, `RS.MA`, `RS.CO`, `RC.RP`, `ID.IM` | Evaluates preparation, response, and recovery maturity across all six CSF 2.0 Functions | Pre-exercise readiness audit and evaluator scoring rubric | Stage 1: Build Your Foundation; Stage 2: Strengthen Your Team | Bridges CCRE CR self-assessment evidence with K12 SIX baseline controls |
| **[Communications Templates](../templates/comms-templates.md)** | `RS.CO`, `RC.CO`, `GV.OC` | Internal and external incident and recovery communications | Supports PIO/Communications inject execution during drills | Stage 3: Lead with Resilience | Aligns with CISA K-12 transparent stakeholder communication guidance |
| **[Contact Roster CSV](../templates/contact-roster.csv)** | `GV.RR`, `GV.SC`, `RS.CO` | Pre-staged internal, insurer, IR firm, ISAC, CISA, and law enforcement contacts | Pre-exercise packet item verified during tabletops | Stage 1: Build Your Foundation; Stage 3: Lead with Resilience | Supports CISA/MS-ISAC/FBI rapid notification paths |
| **[First-Hour One-Pager](../printables/first-hour-incident-response.html)** | `DE.AE`, `RS.MA`, `RS.CO`, `RS.MI` | Condensed first-hour triage, isolation, preservation, and escalation card | Quick-reference job aid placed on tabletop tables | Stage 3: Lead with Resilience | Supports `#StopRansomware` rapid containment and escalation checklist |
| **[Emergency Patch Pre-Authorization Template](../templates/emergency-patch-preauthorization.md)** & [One-Pager](../printables/emergency-patch-preauthorization.html) | `GV.PO`, `GV.RR`, `PR.PS`, `RS.MA`, `RS.MI` | Establishes pre-approved authority for urgent security patching and brief service interruptions outside maintenance windows, with life-safety coordination and patch logging | Pre-incident governance artifact tested in zero-day and AI-accelerated scenarios | Stage 1: Build Your Foundation; Stage 3: Lead with Resilience | Grounded in CoSN December 2026 emergency maintenance brief; K12 SIX vulnerability and patch management essentials |
| **[Facilitator Quick Reference](../printables/facilitator-quick-reference.html)** | `PR.AT`, `ID.IM` | Supports consistent exercise delivery and improvement capture | Condensed NIST SP 800-84 run-of-show, roles, and hotwash card | Stage 2: Strengthen Your Team | Mirrors CISA CTEP facilitator pocket guide practices |
| **[10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit](../printables/pre-tabletop-contact-audit.html)** & [Gap Log CSV](../templates/pre-tabletop-gap-log.csv) | `GV.RR`, `RS.CO`, `ID.IM` | Verifies out-of-band contacts, offline availability, and first-hour decision and family-communication ownership before exercises | Pre-exercise readiness audit and 7-day gap tracking worksheet | Stage 1: Build Your Foundation; Stage 2: Strengthen Your Team | Supports CISA/MS-ISAC/K12 SIX rapid escalation readiness and CISA CTEP pre-exercise checks |
| **[Role Cards Quick Sheet](../printables/role-cards-quick-sheet.html)** | `GV.RR`, `RS.MA`, `RS.CO`, `RS.MI`, `RC.CO` | Condensed multi-role coordination sheet across leadership, IT, legal, comms, ops, and pre-named isolation backup | Printed handout for tabletop participants and offline binders | Stage 2: Strengthen Your Team; Stage 3: Lead with Resilience | Reinforces K12 SIX cross-functional leadership participation and CoSN pre-approved backup authority |
| **[Documentation Hub](index.md), [README](../README.md), [CUSTOMIZE](../CUSTOMIZE.md), [Sources](sources.md)** | `GV.OC`, `GV.PO`, `PR.AT` | Entry points for adopting, localizing, and maintaining an incident response program | Program onboarding and customization guidance | Stage 1: Build Your Foundation | Connects district leadership to verified K-12 federal and coalition references |

## Verified NIST CSF 2.0 Category Reference

For quick reference during exercises and after-action reporting, these are the verified NIST CSF 2.0 Category identifiers from [NIST CSWP 29](https://www.nist.gov/cyberframework) used across this kit:

- **Govern (`GV`):** `GV.OC` (Organizational Context), `GV.RM` (Risk Management Strategy), `GV.RR` (Roles, Responsibilities, and Authorities), `GV.PO` (Policy), `GV.OV` (Oversight), `GV.SC` (Cybersecurity Supply Chain Risk Management)
- **Identify (`ID`):** `ID.AM` (Asset Management), `ID.RA` (Risk Assessment), `ID.IM` (Improvement)
- **Protect (`PR`):** `PR.AA` (Identity Management, Authentication, and Access Control), `PR.AT` (Awareness and Training), `PR.DS` (Data Security), `PR.PS` (Platform Security), `PR.IR` (Technology Infrastructure Resilience)
- **Detect (`DE`):** `DE.CM` (Continuous Monitoring), `DE.AE` (Adverse Event Analysis)
- **Respond (`RS`):** `RS.MA` (Incident Management), `RS.AN` (Incident Analysis), `RS.CO` (Incident Response Reporting and Communication), `RS.MI` (Incident Mitigation)
- **Recover (`RC`):** `RC.RP` (Incident Recovery Plan Execution), `RC.CO` (Incident Recovery Communication)
