# After-Action Report and Improvement Plan (AAR/IP)

Use this template after every tabletop exercise or real-world cybersecurity incident to document verified observations, strengths, gaps, and tracked corrective actions in alignment with **NIST SP 800-84**, **NIST SP 800-61 Rev. 3**, **NIST CSF 2.0 (`ID.IM` Improvement)**, and **CoSN CCRE Cybersecurity Rubric (CR)** evidence requirements.

> **Blameless reporting rule:** Document system, process, playbook, tooling, and communication gaps, never personal blame, following [NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final) and [UK NCSC Phishing Guidance](https://www.ncsc.gov.uk/guidance/phishing) on psychological safety and learning culture. Keep real IP addresses, hostnames, credentials, and student or staff PII out of general-circulation copies.

## 1. Exercise or Incident Overview

| Field | Entry |
| :--- | :--- |
| **District** | `[District name]` |
| **Event Type** | `[ ] Tabletop Exercise   [ ] Multi-Agency Joint Tabletop   [ ] Real-World Incident` |
| **Scenario / Incident Title** | `[e.g., Scenario 02: Districtwide Ransomware]` |
| **Date and Duration** | `[YYYY-MM-DD, e.g., 2026-11-12, 90 minutes]` |
| **Facilitator / Incident Commander** | `[Role / Name]` |
| **Note Taker (Scribe)** | `[Role / Name]` |
| **Evaluator(s)** | `[Role / Name or External Partner Role]` |
| **Date AAR Published (Target: within 10 business days)** | `[YYYY-MM-DD]` |
| **Information Handling Marking (TLP)** | `[e.g., TLP:AMBER - Internal District Leadership Only]` |

## 2. Participating Roles and Agencies

List every internal role and external partner represented (by title/role; attach separate sign-in sheet for CCRE evidence if needed):

- **Internal District Roles:** `[e.g., CIO / IT Director, Cybersecurity Lead, Superintendent, Communications / PIO, Legal / Data Privacy Officer, 2 Building Principals, Finance / Operations Director]`
- **External Partners (if joint exercise):** `[e.g., City IT Lead, County IT Lead, State CISO Liaison, CISA Regional Advisor, Local Law Enforcement Liaison, or None]`
- **Roles Absent or Represented by Backup:** `[List any missing roles and note impact on handoffs]`

## 3. Executive Summary

Write 3 to 5 concise sentences summarizing what was exercised or occurred, how the team performed overall against core objectives, the top 2 strengths demonstrated, and the top 3 improvements prioritized over the next 30 to 90 days.

`[Insert plain-language executive summary suitable for Superintendent and School Board briefing.]`

## 4. Objectives and CSF 2.0 Capability Assessment

Evaluate each objective using an honest evidence standard aligned with CoSN's guidance (**"only mark levels supported by evidence"**):

- **Demonstrated (Evidence Verified):** Team completed the action using current tools, written procedures, and live or printed contacts.
- **Partially Demonstrated (Friction Observed):** Team reached the right answer conceptually, but lacked a printed contact, clear written authority, or tested technical process.
- **Gap Identified (Not Demonstrated):** Plan, tool, backup, or role handoff was missing, outdated, or untested.

| # | Objective Tested | NIST CSF 2.0 Category | CoSN CCRE Roadmap Stage | Rating (Demonstrated / Partial / Gap) | Key Evidence Observed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `[Objective 1 from scenario]` | `[e.g., DE.AE, RS.MA]` | `[e.g., Stage 3: Lead with Resilience]` | `[Rating]` | `[Specific action or log entry observed]` |
| 2 | `[Objective 2 from scenario]` | `[e.g., RS.MI, PR.AA]` | `[e.g., Stage 2: Strengthen Your Team]` | `[Rating]` | `[Specific action or log entry observed]` |
| 3 | `[Objective 3 from scenario]` | `[e.g., RS.CO, GV.RR]` | `[e.g., Stage 3: Lead with Resilience]` | `[Rating]` | `[Specific action or log entry observed]` |
| 4 | `[Objective 4 from scenario]` | `[e.g., RC.RP, PR.IR]` | `[e.g., Stage 3: Lead with Resilience]` | `[Rating]` | `[Specific action or log entry observed]` |
| 5 | `[Objective 5 from scenario]` | `[e.g., ID.IM]` | `[e.g., Stage 1: Build Your Foundation]` | `[Rating]` | `[Specific action or log entry observed]` |

## 5. Key Strengths to Sustain

1. **`[Strength 1 title]`** (`[CSF 2.0 Category]`): `[Describe what worked well and why it should be preserved.]`
2. **`[Strength 2 title]`** (`[CSF 2.0 Category]`): `[Describe what worked well and why it should be preserved.]`
3. **`[Strength 3 title]`** (`[CSF 2.0 Category]`): `[Describe what worked well and why it should be preserved.]`

## 6. Areas for Improvement (Observed Gaps)

1. **`[Gap 1 title]`** (`[CSF 2.0 Category]`):
   - **Observation:** `[What stalled, was missing, or relied on an untested assumption?]`
   - **Operational Impact:** `[How would this delay containment, school safety, payroll, or legal compliance in a real event?]`
   - **Recommendation:** `[Specific playbook, roster, training, or technical change required.]`
2. **`[Gap 2 title]`** (`[CSF 2.0 Category]`):
   - **Observation:** `[Describe gap.]`
   - **Operational Impact:** `[Describe impact.]`
   - **Recommendation:** `[Describe fix.]`
3. **`[Gap 3 title]`** (`[CSF 2.0 Category]`):
   - **Observation:** `[Describe gap.]`
   - **Operational Impact:** `[Describe impact.]`
   - **Recommendation:** `[Describe fix.]`

## 7. Improvement Plan (Action Tracker)

Track every corrective action to verified closure at 30, 60, and 90 days.

| Action ID | Corrective Action | NIST CSF 2.0 Category | CoSN CCRE Stage | Priority (30 / 60 / 90 Day) | Owner Role | Target Date | Verification Evidence Required | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IP-01` | `[e.g., Print offline contact roster including cyber insurer 24/7 hotline for all 7 roles]` | `GV.RR`, `RS.CO` | Build Your Foundation | 30 Day | CIO / IT Director | `[YYYY-MM-DD]` | Signed distribution check of printed binders | Open |
| `IP-02` | `[e.g., Test full clean restore of SIS and payroll from immutable backup]` | `PR.IR`, `RC.RP` | Lead with Resilience | 60 Day | Cybersecurity Lead | `[YYYY-MM-DD]` | Dated restore test log with elapsed time | Open |
| `IP-03` | `[e.g., Enforce phishing-resistant MFA on all IT admin and payroll accounts]` | `PR.AA` | Strengthen Your Team | 30 Day | CIO / IT Director | `[YYYY-MM-DD]` | IdP policy export showing 100% enrollment | Open |
| `IP-04` | `[e.g., Audit SIS rostering connectors for data minimization and DPA currency]` | `GV.SC`, `PR.DS` | Strengthen Your Team | 90 Day | Data Privacy Officer | `[YYYY-MM-DD]` | Updated vendor inventory and DPA tracker | Open |

## 8. CoSN CCRE Cybersecurity Rubric (CR) Evidence Package

Check off the artifacts archived together in `[District readiness archive location]` to substantiate your next CoSN Cybersecurity Rubric self-assessment review:

- [ ] Dated participant roster / sign-in sheet
- [ ] Completed [Incident Log CSV](incident-log.csv) from the exercise
- [ ] Completed [Tabletop Readiness Checklist CSV](tabletop-readiness-checklist.csv)
- [ ] Final approved After-Action Report and Improvement Plan (this document)
- [ ] Copies of updated playbook, role cards, contact roster, or technical test logs showing Improvement Plan closure

## 9. Sign-Off and Next Exercise Date

- **Reviewed by (CIO / IT Director):** ________________________ **Date:** ____________
- **Reviewed by (Superintendent / Cabinet Sponsor):** ________________________ **Date:** ____________
- **30-Day Progress Check Date:** `[YYYY-MM-DD]`
- **Next Scheduled Tabletop Exercise & Scenario:** `[YYYY-MM-DD, Scenario #]`
