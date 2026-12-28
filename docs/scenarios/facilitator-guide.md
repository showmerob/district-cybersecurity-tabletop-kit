# Tabletop Exercise Facilitator Guide

This guide helps any K-12 technology leader, cybersecurity coordinator, or partner facilitator plan, run, and evaluate a **60 to 90 minute** discussion-based tabletop exercise aligned to **NIST SP 800-84** (*Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities*) and **CISA Tabletop Exercise Packages (CTEP)** practices.

> **Facilitator principle:** A tabletop exercise tests the district's plans, checklists, and handoffs, never the personal competence of the people in the room. Finding a gap in a conference room is a success because you can fix it before a real adversary exploits it. Research and public-sector guidance confirm that psychological safety and a blameless reporting culture accelerate incident reporting and candid gap discovery, while punitive approaches push mistakes underground ([UK NCSC Phishing Attacks: Defending Your Organisation](https://www.ncsc.gov.uk/guidance/phishing), [NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final), and [CISA CTEP](https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages)).

> **Interactive Facilitation Tool:** Run any of the five scenarios live using the browser-based **[60-Minute Tabletop Facilitator Console](facilitator-console.html)**, featuring a live countdown timer, automatic and manual inject unlocks, optional milestone chime, and local After-Action Notes with Print/PDF and Markdown export.

## NIST SP 800-84 Tabletop Lifecycle

NIST SP 800-84 organizes exercises into four connected phases: **Design**, **Development**, **Conduct**, and **Evaluation**. This kit supplies the core scenarios and templates so a district can move from planning to a documented improvement plan in three to four weeks.

```mermaid
flowchart LR
    P1["1. Design & Plan<br/>(Weeks -4 to -2)<br/>Pick scenario, set CSF 2.0<br/>objectives, invite roles"]
    P2["2. Develop & Prep<br/>(Week -1)<br/>Tailor injects, print role cards<br/>& offline contact roster"]
    P3["3. Conduct Exercise<br/>(60 to 90 min)<br/>Ground rules, T+0 to T+60/75<br/>injects, live incident log"]
    P4["4. Hotwash<br/>(Final 15 min)<br/>Immediate strengths, gaps,<br/>and 30-day quick wins"]
    P5["5. AAR & Improve<br/>(Days +1 to +10)<br/>Publish AAR/IP, assign owners,<br/>file CoSN CCRE CR evidence"]

    P1 --> P2 --> P3 --> P4 --> P5
    P5 -.->|"Feeds next cycle (ID.IM)"| P1

    classDef navy fill:#0B1F3A,stroke:#071529,color:#FFFFFF
    classDef teal fill:#0E7490,stroke:#0B5D73,color:#FFFFFF
    classDef alert fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    classDef green fill:#166534,stroke:#14532D,color:#FFFFFF
    class P1,P2 navy
    class P3 alert
    class P4 teal
    class P5 green
```

*Diagram description: A five-stage horizontal flow showing the NIST SP 800-84 tabletop exercise lifecycle. Stage 1 Design and Plan (Weeks -4 to -2) selects the scenario, sets CSF 2.0 objectives, and invites roles. Stage 2 Develop and Prep (Week -1) tailors injects and prints role cards and the offline contact roster. Stage 3 Conduct Exercise (60 to 90 minutes) covers ground rules, timed injects from T+0 to T+60 or T+75, and the live incident log. Stage 4 Hotwash (final 15 minutes) captures immediate strengths, gaps, and 30-day quick wins. Stage 5 AAR and Improve (Days +1 to +10) publishes the After-Action Report and Improvement Plan, assigns owners, and files CoSN CCRE Cybersecurity Rubric evidence, looping back into Stage 1 for continuous improvement (ID.IM).*

## Phase 1: Planning and Design (2 to 4 Weeks Before)

1. **Choose the scenario from your highest-priority gaps:** Review your latest **CoSN CCRE Cybersecurity Rubric (CR)** self-assessment or [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv) and pick the scenario in [docs/scenarios/index.md](index.md) that exercises your weakest CSF 2.0 functions. To rehearse decisions under compressed timelines from AI-accelerated, agentic attacks such as ARTEX-style intrusions, choose [Scenario 05: AI-Accelerated Automated Intrusion (ARTEX-Style Attack)](05-ai-accelerated-intrusion.md), and consider running injects on a tighter clock to practice decisions in the first 15 to 60 minutes.
2. **Confirm scope and objectives:** Limit each session to **3 to 5 measurable objectives** (each kit scenario already provides mapped CSF 2.0 objectives). Trying to test every policy in 60 minutes causes shallow discussion.
3. **Select the right room roster:** Invite decision-makers and backups, not just IT. Most K-12 incident bottlenecks happen at handoffs between IT, the Superintendent, Legal, Communications, Principals, and Finance.
4. **Tailor without over-complicating:** Swap bracketed `[District name]` placeholders, confirm your current out-of-band communication method, and adjust timing references (such as grading periods, payroll cycles, or school start times) to feel realistic for `[District name]`.
5. **Prepare printed packets:** Print one copy per participant of:
   - The [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit](../../printables/pre-tabletop-contact-audit.pdf) (for the Facilitator and leadership leads to complete before the clock starts)
   - The [First-Hour Incident Response One-Pager](../../printables/first-hour-incident-response.pdf)
   - Their section of [Role Cards](../role-cards.md) or the [Role Cards Quick Sheet](../../printables/role-cards-quick-sheet.pdf)
   - `[District name]`'s local [Contact Roster](../../templates/contact-roster.csv) (sanitized if external guests are present)
   - Optional (especially for Scenarios 04 and 05): `[District name]`'s signed [Emergency Patch Pre-Authorization Template](../../templates/emergency-patch-preauthorization.md) ([PDF](../../printables/emergency-patch-preauthorization.pdf))
   - Blank notepad or copies of [templates/incident-log.csv](../../templates/incident-log.csv) for the Scribe

### 10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit

Tabletop exercises consistently expose two preventable bottlenecks: stale emergency contact lists and unclear first-hour family-communication ownership. Running a focused 10-minute pre-tabletop audit surfaces those gaps before the exercise starts so participants can focus on scenario decisions rather than hunting for phone numbers or debating who sends the first holding statement.

- **When to run it:** Run the audit during **Week -1 prep** so stale contact details or missing backups can be corrected ahead of time, then run a quick confirmation pass again in the **10 minutes before the exercise starts, before the clock starts**.
- **Part 1 - Out-of-Band Contact List Freshness Check (~4 minutes):** Verify working cell numbers, personal/backup emails, and the after-hours escalation order for the Superintendent, CIO/IT Lead, Communications Director, Legal/Board Liaison, Facilities/Safety, Cyber Insurance carrier (24/7 breach hotline and policy reference), State/Regional CISA, MS-ISAC, and K12 SIX contacts, and local law enforcement. Confirm a current printed or offline copy of [templates/contact-roster.csv](../../templates/contact-roster.csv) is stored somewhere reachable if email, the directory, or the network is down.
- **Part 2 - First-Hour Decision & Family-Communication Ownership Check (~4 minutes):** Explicitly assign primary owners and named backups before the clock starts for authorizing network isolation, approving the first holding statement to families and staff within 60 minutes, operating the backup family-notification channel if the primary SIS/messaging system is unavailable, owning media updates, and owning board updates.
- **Part 3 - Post-Audit Gap Log (~2 minutes):** Record every stale number, unassigned role, or missing offline copy on the audit card or in [templates/pre-tabletop-gap-log.csv](../../templates/pre-tabletop-gap-log.csv). Assign every gap a named fix owner and a due date no later than 7 days out.
- **Printable audit card:** [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit (Printable HTML)](../../printables/pre-tabletop-contact-audit.html) | [PDF](../../printables/pre-tabletop-contact-audit.pdf)

## Exercise Control Roles

Every tabletop runs noticeably smoother when three control roles are clearly separated from the participants playing district roles:

| Control Role | Core Responsibilities | Helpful Tip |
| :--- | :--- | :--- |
| **Facilitator** | Opens the session, reads ground rules, delivers each timed inject, keeps the clock moving, draws quieter roles into the conversation, parks deep technical tangents in a visible "parking lot," and leads the hotwash. | Avoid answering questions for the team. Turn questions back to the room: *"Who owns that decision today, and where would you look first?"* |
| **Note Taker (Scribe)** | Records timestamped decisions, action owners, missing contacts, policy uncertainties, and parking-lot items directly into [templates/incident-log.csv](../../templates/incident-log.csv) or a shared visible notes document. | Capture exact friction points (for example, *"No one knew the cyber insurer's 24/7 phone number without accessing email"*). Those specifics power a strong AAR. |
| **Evaluator** | Observes silently against the scenario's CSF 2.0 objectives and expected actions, marking what was demonstrated with evidence versus assumed or missed on [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv). | In a smaller district, a trusted peer CIO from a neighboring district, city/county IT lead, or CISA regional advisor makes an excellent neutral Evaluator. |

## Ground Rules and No-Fault Environment

Read these six ground rules aloud at the start of every session so participants relax and engage candidly:

1. **No-fault, blameless environment:** We are stress-testing our plans, checklists, and assumptions, not evaluating individual job performance. Honest admission of *"I do not know who has that password"* is far more valuable than guessing. Blameless exercises and debriefs align with [NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final), [CISA CTEP](https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages), and [UK NCSC 10 Steps to Cyber Security](https://www.ncsc.gov.uk/collection/10-steps) guidance on building organizational security culture.
2. **Play the district we have today:** Base every answer on the people, tools, contracts, and printed rosters `[District name]` actually possesses right now, not tools budgeted for next year.
3. **Accept the scenario injects as given:** Do not spend time arguing that an email filter or firewall would have blocked the attack. Note the existing control as a strength, accept the inject as the starting premise, and practice what happens when a control fails.
4. **Stay in your lane and speak up across lanes:** Respond from your real role, and explicitly name what information or approval you need from another role.
5. **No real-world panic:** Do not place unannounced calls to external agencies, insurers, media, or families. Any real connectivity test (such as checking an out-of-band SMS group) must begin with **"EXERCISE, EXERCISE, EXERCISE."**
6. **Real-world safety stop:** If an actual district emergency occurs during the tabletop, anyone may say **"REAL-WORLD PAUSE"** to halt the drill immediately.

## Pacing a 60 to 90 Minute Tabletop

| Time Block (60 min) | Time Block (90 min) | Activity | Facilitator Focus |
| :--- | :--- | :--- | :--- |
| Minutes 0 to 7 | Minutes 0 to 10 | Welcome, objectives, introductions, ground rules | Establish no-fault tone; verify everyone knows their role card. |
| Minutes 7 to 15 | Minutes 10 to 20 | **Inject 1 (`T+0`)**: Initial signal | Test detection verification, severity triage, and Incident Commander naming. |
| Minutes 15 to 24 | Minutes 20 to 32 | **Inject 2 (`T+15`)**: Scope expansion | Test containment, out-of-band comms, and leadership notification. |
| Minutes 24 to 33 | Minutes 32 to 44 | **Inject 3 (`T+30`)**: Operational or external twist | Test Legal, PIO, Finance, Principals, and external escalation calls. |
| Minutes 33 to 42 | Minutes 44 to 56 | **Inject 4 (`T+45`)**: Peak decision pressure | Force clear executive/technical decisions (isolation, notice, ransom/vendor stance). |
| Minutes 42 to 50 | Minutes 56 to 66 | **Inject 5 (`T+60`)**: Eradication and recovery | Test clean restore ordering, verification, and sustained updates. |
| *(Skip in 60 min)* | Minutes 66 to 75 | **Optional Inject 6 (`T+75`)**: Next-day or board pressure | Test multi-day stamina, board briefings, media follow-up, and staffing fatigue. |
| Minutes 50 to 60 | Minutes 75 to 90 | **Hotwash debrief** | Capture immediate strengths, gaps, and top 30-day fixes while memory is fresh. |

### Optional Reusable Twist: "Leader Is Unreachable" Inject

Facilitators can drop the **"Leader Is Unreachable"** optional first-hour inject from [Scenario 02: Districtwide Ransomware](02-districtwide-ransomware.md#optional-first-hour-inject-t-15-variant-leader-is-unreachable) into **any** scenario in this kit during the first 15 to 30 minutes (`T+15` or `T+30`). Simply announce that the Superintendent or the CIO / IT Director cannot be reached after attempting the out-of-band contact list, and let the room discover whether a pre-named backup holds written authority to isolate systems (see [Role Card 8: Pre-Named Isolation Authority](../role-cards.md)) or apply emergency security patches (see [Emergency Patch Pre-Authorization Template](../../templates/emergency-patch-preauthorization.md)). Running this twist tests whether the backups named on your [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit](../../printables/pre-tabletop-contact-audit.pdf) hold up under real time pressure and surfaces hesitation gaps you can fix in writing before a real incident.

### Handling Common Facilitation Challenges

- **One technical voice dominates the room:** Pause kindly and redirect: *"Thank you for walking through the containment steps. Before we go deeper on firewall rules, let's check in with our Building Principals and Communications Lead: what are you hearing in schools right now, and what do you need from IT?"*
- **The group gets stuck debating a hypothetical policy:** Write the question on the parking lot whiteboard, assign an owner to research it after the drill, and say: *"For today's exercise, assume our current playbook has no written rule on that. What is your best judgment call in the next 10 minutes?"*
- **Participants jump ahead to long-term recovery during `T+15`:** Bring them back to the clock: *"Hold that recovery sequencing thought for Inject 5. Right now we are 15 minutes into an active event and do not yet know the full blast radius. What must happen in the next 15 minutes?"*
- **External observers stay silent:** If city/county IT, state CISO staff, or law enforcement partners attend, explicitly ask at `T+30` and `T+45`: *"What exact details would your agency need from `[District name]` at this moment to help most effectively?"*

## Running the Hotwash (Final 15 Minutes)

Conduct the hotwash immediately before anyone leaves the room. Use a whiteboard or shared screen with three columns:

1. **What worked well (Strengths):** Policies, backups, relationships, or instincts that held up under pressure.
2. **Where we slowed down or hit gaps (Areas for Improvement):** Missing contact numbers, unclear authority, single points of failure, or outdated technical assumptions.
3. **Top 3 actions for the next 30 days (Quick Wins):** Concrete, assigned tasks (each with one named owner role and a target completion date) that immediately reduce risk.

Close by thanking participants for candid engagement and announcing the target date (recommended: **within 10 business days**) to circulate the draft After-Action Report.

## After-Action Report, Improvement Plan, and CCRE Evidence

Following NIST SP 800-84, a tabletop only creates lasting resilience when findings are documented and tracked to closure:

1. **Draft the AAR within 10 business days** using [templates/after-action-report.md](../../templates/after-action-report.md). Combine the Scribe's [templates/incident-log.csv](../../templates/incident-log.csv), the Evaluator's [templates/tabletop-readiness-checklist.csv](../../templates/tabletop-readiness-checklist.csv), and the hotwash whiteboard.
2. **Keep the AAR blameless and action-oriented:** Frame gaps around plans, processes, training, and tooling, never around individuals ([NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final), [UK NCSC Phishing Guidance](https://www.ncsc.gov.uk/guidance/phishing)). Every corrective action must name a **CSF 2.0 Category**, an **owner role**, a **priority**, and a **target date**.
3. **Track closure at 30, 60, and 90 days and sustain a recurring drill cadence:** Review open improvement plan items during monthly technology or cabinet meetings until verified complete, and schedule recurring role-based drills across the school year to sustain skill retention ([NIST SP 800-50 Rev. 1](https://csrc.nist.gov/pubs/sp/800/50/r1/final)).
4. **File as evidence for CoSN CCRE:** Store the dated sign-in sheet, completed AAR/IP, and updated playbook or contact roster in your district readiness folder so your team has verifiable evidence when updating ratings in the **CoSN Cybersecurity Rubric (CR) for Education** (see [Standards Alignment](../standards-alignment.md)).

## Related Resources

- [60-Minute Tabletop Facilitator Console (Interactive Web Tool)](facilitator-console.html)
- [Facilitator Quick Reference One-Pager (Printable HTML)](../../printables/facilitator-quick-reference.html) | [PDF](../../printables/facilitator-quick-reference.pdf)
- [10-Minute Pre-Tabletop Contact & First-Hour Ownership Audit (Printable HTML)](../../printables/pre-tabletop-contact-audit.html) | [PDF](../../printables/pre-tabletop-contact-audit.pdf) | [Gap Log CSV](../../templates/pre-tabletop-gap-log.csv)
- [Emergency Patch Pre-Authorization Template](../../templates/emergency-patch-preauthorization.md) | [Printable HTML](../../printables/emergency-patch-preauthorization.html) | [PDF](../../printables/emergency-patch-preauthorization.pdf)
- [Tabletop Scenarios Hub](index.md)
- [Incident Response Playbook](../incident-response-playbook.md)
- [Multi-Agency Coordination Guide](../multi-agency-coordination.md)
- [After-Action Report Template](../../templates/after-action-report.md)
