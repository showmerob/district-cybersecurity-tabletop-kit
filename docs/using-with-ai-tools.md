# Using This Kit with AI Assistants

AI assistants can help a district technology and leadership team prepare tabletop exercises, adapt role cards, synthesize anonymized hotwash notes, draft communication templates, and build readiness roadmaps from the **Cybersecurity Tabletop and Incident Response Kit** much faster.

This kit remains the source of truth, and district staff make every security, operational, legal, and communication decision.

```mermaid
flowchart LR
    A["1. Select Kit Files +<br/>Anonymized Notes Only<br/>(Zero logs, IPs, network<br/>diagrams, credentials, or PII)"] --> B["2. Run Prompt in<br/>District-Approved AI<br/>(Keep placeholders &<br/>CSF 2.0 mappings)"]
    B --> C["3. Staff Review &<br/>Side-by-Side Check<br/>(Verify against playbook<br/>and local procedures)"]
    C --> D["4. Leadership &<br/>Legal Review<br/>(Confirm policy, notice<br/>rules & accuracy)"]
    D --> E["5. Use in Tabletop<br/>or District Binder"]

    classDef primary fill:#0B1F3A,stroke:#071529,color:#FFFFFF
    classDef alert fill:#C2410C,stroke:#9A3412,color:#FFFFFF
    classDef teal fill:#0E7490,stroke:#0B5D73,color:#FFFFFF
    classDef done fill:#166534,stroke:#14532D,color:#FFFFFF
    class A alert
    class B primary
    class C,D teal
    class E done
```

*Diagram description: A five-step horizontal workflow for using AI assistants safely with this kit. Step 1 selects kit files and strictly anonymized notes only, with zero real logs, IP addresses, network diagrams, credentials, or PII. Step 2 runs a grounded prompt in a district-approved AI assistant while keeping placeholders and CSF 2.0 mappings intact. Step 3 is staff review and side-by-side verification against the playbook and local procedures. Step 4 is leadership and legal review to confirm policy, notification rules, and accuracy. Step 5 is placing the verified output into a tabletop packet or district binder.*

## Before You Start: Strict Security and Privacy Rules

> **Security Warning: NEVER upload sensitive security or personal data to AI tools**
>
> **NEVER** upload or paste real incident logs, IP addresses, hostnames, network diagrams, vulnerability scan results, credentials, system configurations, active incident details, cyber insurance policies, or student or staff personally identifiable information (PII) into AI tools. Use **only district-approved accounts** and strictly sanitized, non-sensitive inputs (such as this open-source kit and anonymized tabletop discussion notes).

Follow these non-negotiable guardrails before opening any AI workspace:

- **Use only district-approved accounts:** Work strictly inside district-managed education or enterprise accounts with institutional privacy and data-retention agreements, never personal consumer accounts.
- **Keep live incident and infrastructure data completely out of AI tools:** Never paste firewall logs, SIEM alerts, endpoint telemetry, vulnerability scans, Active Directory exports, IP addresses, server hostnames, credentials, API keys, ransom notes containing district identifiers, or network architecture diagrams into any AI assistant.
- **Never upload student or staff PII:** Strip all real names, email addresses, phone numbers, student IDs, employee IDs, and school-specific security details before pasting hotwash notes or draft templates.
- **Keep active SEV-1/SEV-2 legal privilege intact:** Do not summarize active real-world incident investigations in AI tools without explicit approval from district legal counsel and breach counsel; pasting confidential investigation details into third-party tools can jeopardize legal privilege.
- **Check retention and training settings:** Confirm with your district technology administrator that model training on uploaded files and chats is disabled for your district workspace.

## Humans Review All Output

> **Important: Humans review all output**
>
> AI assistants can invent NIST control IDs, misstate state breach notification timelines, drop critical life-safety checks, or flatten important district nuances. Every scenario inject, role card edit, after-action report draft, communication template, or readiness roadmap produced with an AI assistant must be reviewed and edited line by line by district staff, checked against this kit's verified source files, and approved by appropriate district leaders (and legal counsel for any external or breach-related messaging) before use.

## Quick-Start Prompt Pack (5 Minutes)

Prefer not to use AI tools? You do not need them at all: go straight to [Start Here in 15 Minutes](../start-here.md) to download ready-to-edit Microsoft Word (`.docx`), PDF, and Excel (`.xlsx`) templates.

If you want a fast starting draft inside your district-approved AI workspace, follow these three steps:

1. **Download the one-click bundle:** [Download AI Prompt Bundle (.zip)](../downloads/district-cybersecurity-tabletop-kit-ai-prompt-bundle.zip) (contains the 6 core kit templates in clean Markdown plus a plain-text `README-AI-PROMPTS.txt` with privacy rules and starter prompts).
2. **Upload only 1 or 2 files** from the unzipped bundle into your district-managed AI workspace (never upload real logs, network details, filled-in contact rosters, or student/staff PII).
3. **Click "Copy prompt" on one of the four quick-start prompts below**, fill in only general district context (such as student count and school count), and review every line of the draft with your team.

### Quick Prompt A: Customize the Incident Response Playbook for Our District Size

*Upload:* `incident-response-playbook.md` from the AI Prompt Bundle ZIP.

```text
Use only the uploaded incident-response-playbook.md file. Do not invent laws, statistics, NIST control IDs, or vendor names.

Tailor the severity matrix and first-hour checklist for a K-12 public school district with approximately [Number of students, e.g., 3,500] students, [Number of schools, e.g., 6] schools, and an IT team of [Team size, e.g., 5] staff. Keep all [Your ...] blanks intact, preserve all life-safety and legal-review reminders, and end with 5 local decisions our Superintendent, CIO, and Legal Counsel should confirm together.
```

### Quick Prompt B: Adapt the 8 Role Cards to Our Staffing Chart

*Upload:* `role-cards.md` from the AI Prompt Bundle ZIP.

```text
Use only the uploaded role-cards.md file. Do not invent real names, phone numbers, or laws.

Adapt all eight incident response role cards for our district staffing structure (titles only): [Describe your roles, e.g., Director of Technology covers CIO and Cybersecurity Lead; Superintendent covers PIO with an executive assistant; Business Manager covers Finance/Operations; Outside Counsel covers Legal]. Make sure no first-60-minute duty or backup isolation authority step is dropped, keep all [Your ...] blanks intact, and flag any single points of failure.
```

### Quick Prompt C: Turn Anonymized Tabletop Notes into an After-Action Report

*Upload:* `after-action-report.md` from the AI Prompt Bundle ZIP.

```text
Use only the uploaded after-action-report.md file and the strictly anonymized tabletop notes below. Do not invent findings, metrics, or dates not present in my notes.

Draft a blameless After-Action Report and Improvement Plan with concrete 30, 60, and 90 day corrective actions. Keep [Owner role] and [Date: YYYY-MM-DD] blanks wherever my notes do not specify them, and end with a short human verification checklist before we file this report as readiness evidence.

Anonymized tabletop notes (confirm zero real names, IPs, hostnames, logs, or PII):
[Paste sanitized notes here]
```

### Quick Prompt D: Pre-Draft Staff and Family Holding Statements

*Upload:* `comms-templates.md` from the AI Prompt Bundle ZIP.

```text
Use only the uploaded comms-templates.md file. Do not invent legal advice or statutory deadlines.

Pre-draft plain-language holding statements for Staff, Families, School Board, and Front-Office Phone Scripts for a [Non-sensitive scenario, e.g., morning network disruption or third-party vendor incident] in a K-12 school district. Keep all [Your ...] blanks intact. Follow every rule strictly: do not speculate on root cause, do not promise "no data was accessed", and do not use the legal term "data breach" before forensic and legal clearance.
```

Need detailed platform setup steps or advanced prompts (custom scenario injects, CoSN CCRE roadmaps, and multi-agency tabletop briefs)? Keep reading below.

## Which Files to Load

Load only the kit files needed for your specific task. Keeping the context small produces cleaner, more verifiable drafts.

| Kit File | When to Load It |
| :--- | :--- |
| [docs/incident-response-playbook.md](incident-response-playbook.md) | When aligning scenarios, injects, or checklists to SEV-1 to SEV-4 criteria, first-hour steps, or decision trees. |
| [docs/standards-alignment.md](standards-alignment.md) | When mapping tabletop findings or CoSN CCRE Cybersecurity Rubric (CR) gaps to verified NIST CSF 2.0 Categories and CCRE roadmap stages. |
| [docs/scenarios/facilitator-guide.md](scenarios/facilitator-guide.md) | When planning exercise timing, ground rules, hotwash prompts, or NIST SP 800-84 AAR structure. |
| `docs/scenarios/01` through `05` ([Scenarios Hub](scenarios/index.md)) | Load the **single scenario file** you want to tailor to your district's size, grade bands, or calendar. |
| [docs/role-cards.md](role-cards.md) | When adapting the seven district role cards to a smaller or larger organizational chart. |
| [docs/multi-agency-coordination.md](multi-agency-coordination.md) | When preparing a joint tabletop planning brief or partner invitation checklist. |
| [templates/after-action-report.md](../templates/after-action-report.md) | When turning strictly anonymized hotwash notes into a structured NIST SP 800-84 AAR and Improvement Plan. |
| [templates/comms-templates.md](../templates/comms-templates.md) | When adapting holding statements and updates for staff, families, the school board, or media. |
| [templates/tabletop-readiness-checklist.csv](../templates/tabletop-readiness-checklist.csv) ([Excel .xlsx](../downloads/excel/tabletop-readiness-checklist.xlsx)) | When organizing readiness gaps and CSF 2.0 priorities. |

### Ways to Give Kit Files to an Assistant

- **Upload individual files:** Download only the Markdown (`.md`) and CSV (`.csv`) files needed for your task and attach them to your district-approved assistant workspace.
- **Download the repository as a ZIP:** Download the repository archive, unzip it locally, and upload only the specific docs and templates relevant to your current exercise. Never upload your filled-in local `contact-roster.csv` (which contains real phone numbers) or any live `incident-log.csv` from a real event.
- **Paste a single document:** If your approved tool works best with pasted text, copy and paste just the relevant Markdown document alongside your prompt.

## Setting Up Your AI Assistant

The setup steps below cover four assistant platforms commonly available to school districts. They are listed as neutral examples, not endorsements. Use whichever platform your district has approved, and look for equivalent menu options if interfaces change.

### Google Gemini (Gems and NotebookLM)

Districts on Google Workspace can ground kit files in a custom **Gem** in Gemini or in a source-grounded notebook in **NotebookLM**.

#### Option A: Create a Gem in Gemini

1. Sign in to **Gemini** with your district-approved Google Workspace account.
2. Open the option to create a new **Gem** and give it a clear name (for example, "K-12 Tabletop Planning Assistant").
3. In the instructions field, instruct the Gem to rely strictly on the uploaded kit files, keep `[District name]` style placeholders intact, cite only NIST CSF 2.0 Categories and standards facts present in the kit, never invent laws or control IDs, and remind staff that humans review all output.
4. Upload the relevant kit Markdown and CSV files (never upload filled-in contact rosters, real logs, or network diagrams).
5. Save the Gem and start a new conversation for each tabletop exercise or planning task.

#### Option B: Use NotebookLM

1. Sign in to **NotebookLM** with your district-approved Google account and create a new notebook (for example, "Cybersecurity Tabletop Kit").
2. Add the selected kit Markdown files as sources.
3. Use the notebook to compare scenario objectives against `docs/standards-alignment.md`, draft facilitator reminders, or prepare non-sensitive briefing summaries grounded directly in the kit.
4. Click the inline citations NotebookLM produces to verify every statement directly against the uploaded kit files before sharing internally.

### ChatGPT (Projects, Custom GPTs, ChatGPT Edu, and ChatGPT for Teachers)

Where available, prefer district-managed **ChatGPT Edu** or **ChatGPT for Teachers** accounts over personal consumer accounts.

#### Option A: Create a Project

1. Sign in to your district-approved **ChatGPT** account (**ChatGPT Edu** or **ChatGPT for Teachers** where available).
2. Create a new **Project** dedicated to tabletop planning and playbook customization.
3. Upload the relevant kit Markdown and CSV files to the Project knowledge area (excluding any file with real district phone numbers, logs, or PII).
4. Add Project instructions directing ChatGPT to stay grounded strictly in the uploaded kit files, preserve `[District name]` style placeholders, never invent NIST control IDs, statutes, or URLs, and flag anything needing legal or technical verification.
5. Open a separate chat inside the Project for each scenario or deliverable.

#### Option B: Create a Custom GPT

1. If your district workspace supports **Custom GPTs**, create a private or team-only GPT for your cybersecurity readiness team.
2. Add instructions requiring strict grounding in uploaded kit files, preservation of placeholders, and explicit flags for any item requiring legal counsel or IT confirmation.
3. Upload the selected kit Markdown and CSV files as knowledge.
4. Keep sharing restricted to authorized district staff.

### Claude (Projects)

1. Sign in to your district-approved **Claude** account.
2. Create a new **Project** for your district tabletop exercise program.
3. Upload the selected kit Markdown and CSV files to Project Knowledge (never upload real logs, IPs, hostnames, credentials, or PII).
4. Set Project Instructions directing Claude to rely solely on the uploaded kit files, keep all `[placeholder]` fields intact, use only verified NIST CSF 2.0 Categories from `docs/standards-alignment.md`, and list open decisions for human review.
5. Start a fresh chat inside the Project for each scenario, role-card adaptation, or anonymized AAR draft.

### Microsoft 365 Copilot

1. Sign in to your district-approved **Microsoft 365 Copilot** account.
2. Store only the clean, public kit Markdown and CSV files (no real logs, IPs, network diagrams, or filled-in rosters) in a dedicated folder in SharePoint or OneDrive scoped to your readiness planning team.
3. Where available in your Microsoft 365 Copilot workspace, create an **agent** or **notebook** grounded on that folder, with instructions to stay strictly grounded in the kit files, keep bracketed placeholders intact, and flag anything requiring legal or leadership confirmation.
4. If agents or notebooks are not enabled in your tenant, reference or attach the selected kit files directly inside a Microsoft 365 Copilot chat and use the starter prompts below.

## Starter Prompts

Copy a prompt below and fill in only **non-sensitive, generalized district context** (such as approximate student count, number of schools, or general staffing model). Never paste real incident logs, IP addresses, hostnames, credentials, network diagrams, or student/staff PII.

### 1. Tailor a Tabletop Scenario to District Size and Staffing

*When to use:* During Phase 1 planning (2 to 4 weeks before a drill) to adapt one of the five scenarios to a small rural district, mid-size suburban district, or large multi-campus district.

```text
Use only the uploaded Cybersecurity Tabletop and Incident Response Kit files (specifically the uploaded scenario file, docs/role-cards.md, and docs/scenarios/facilitator-guide.md). Do not invent NIST control IDs, laws, statistics, or vendor products.

Task:
1. Tailor the uploaded scenario for a K-12 district with approximately [Number of students, e.g., 2,500] students, [Number of schools, e.g., 5] schools, and an IT team of [Team size, e.g., 4 staff where the IT Director also serves as Cybersecurity Lead].
2. Keep the exact T+0, T+15, T+30, T+45, T+60 (and optional T+75) inject cadence and all NIST CSF 2.0 objectives from the scenario.
3. Adjust the participant roster and role-specific discussion prompts so combined roles are realistic for our staffing level without dropping any essential decision or handoff.
4. Keep all bracketed placeholders like [District name] intact.
5. End with a short list of 3 to 5 local details our Facilitator must verify before exercise day (for example, school start times, payroll cycle, or backup channels).
```

### 2. Generate Custom Injects for a Local Calendar or Operational Wrinkle

*When to use:* When you want to refresh a scenario for a repeat annual exercise (for example, during state assessment week, graduation week, or a winter weather morning).

```text
Use only the uploaded Cybersecurity Tabletop and Incident Response Kit files (specifically the uploaded scenario file and docs/incident-response-playbook.md). Do not invent laws, citations, or vendor names, and do not reference any real district or agency.

Task:
1. Propose 2 alternative injects (for T+30 and T+45) that fit the uploaded scenario during [Non-sensitive calendar window, e.g., state testing week or first week of school].
2. For each inject, include:
   - Scenario Update (Read Aloud) using [District name] placeholders
   - Role-Specific Discussion Prompts across IT, Superintendent, Communications/PIO, Legal/Privacy, Principals, and Finance/Operations
   - Expected Actions aligned to docs/incident-response-playbook.md
   - Facilitator Notes highlighting one likely bottleneck
3. Map each inject to the verified NIST CSF 2.0 Categories listed in docs/standards-alignment.md.
4. Flag any operational assumptions our planning team should confirm before using the injects.
```

### 3. Adapt Role Cards to Your District Org Chart

*When to use:* Before distributing role packets to cabinet members and principals when your district combines or splits the seven default kit roles.

```text
Use only the uploaded Cybersecurity Tabletop and Incident Response Kit files (specifically docs/role-cards.md and docs/incident-response-playbook.md). Do not invent real people's names, phone numbers, or external laws.

Task:
1. Adapt the seven role cards in docs/role-cards.md to match our generalized staffing structure:
   [Describe role structure using titles only, e.g., "Director of Technology covers both CIO and Cybersecurity Lead; Superintendent covers PIO with an Administrative Assistant; Business Manager covers Finance/Ops; Outside District Counsel is on call for Legal."]
2. Ensure zero first-60-minute responsibilities from docs/role-cards.md are lost when roles are combined.
3. For every adapted card, include a clear "Backup Designee Needed" line and keep all bracketed placeholders like [Out-of-band bridge / phone line] intact.
4. Highlight any single points of failure where one title holds too many simultaneous first-hour tasks and suggest how to assign a backup role.
```

### 4. Summarize Anonymized Hotwash Notes into an After-Action Report

*When to use:* Within 10 business days after a tabletop exercise to convert strictly anonymized whiteboard notes into a clean draft following NIST SP 800-84.

```text
Use only the uploaded Cybersecurity Tabletop and Incident Response Kit files (specifically templates/after-action-report.md and docs/standards-alignment.md) and the anonymized tabletop hotwash notes pasted below. Do not invent findings, metrics, or dates not present in my notes.

Task:
1. Draft a completed After-Action Report and Improvement Plan following every section of templates/after-action-report.md.
2. Keep the tone strictly blameless and systems-focused (test the plan, not the people).
3. Map every Strength and Area for Improvement to verified NIST CSF 2.0 Functions and Categories from docs/standards-alignment.md and note which CoSN CCRE roadmap stage it supports (Build Your Foundation, Strengthen Your Team, or Lead with Resilience).
4. Leave bracketed placeholders such as [Owner role] and [Target date] wherever my notes do not specify one.
5. Add a short "Verification Checklist for Humans" listing items the Facilitator and CIO must confirm before filing this AAR as CoSN CCRE Cybersecurity Rubric evidence.

Anonymized tabletop hotwash notes (verify zero real names, IPs, hostnames, logs, or PII before pasting):
[Paste sanitized tabletop exercise notes here]
```

### 5. Draft Family, Staff, Board, and Media Communication Templates

*When to use:* During peacetime preparedness (before an incident) to pre-stage plain-language holding statements and update templates for your Communications / PIO binder.

```text
Use only the uploaded Cybersecurity Tabletop and Incident Response Kit files (specifically templates/comms-templates.md and docs/incident-response-playbook.md). Do not invent legal advice, statutory timelines, or unverified claims.

Task:
1. Adapt the holding statement and follow-up templates in templates/comms-templates.md for a [Non-sensitive scenario type, e.g., morning network outage / ransomware disruption or third-party edtech vendor incident] tailored for a [District size/type, e.g., K-12 public district].
2. Produce clean drafts for four audiences: (a) All Staff, (b) Families, (c) School Board Briefing, and (d) Media / Front-Office Script.
3. Keep all bracketed placeholders like [District name], [Date and time], and [Public status URL] intact.
4. Follow the kit's communication rules strictly: do not speculate on root cause, do not promise "no data was accessed," and do not use the legal term "confirmed data breach" prior to forensic and legal clearance.
5. End with a reminder that Communications/PIO, CIO, Superintendent, and Legal Counsel must review and approve every message before use.
```

### 6. Build a Readiness Improvement Plan from CCRE Self-Assessment Gaps

*When to use:* After completing your CoSN Cybersecurity Rubric (CR) self-assessment, to turn high-level, non-sensitive gap themes into a 12-month tabletop and playbook roadmap.

```text
Use only the uploaded Cybersecurity Tabletop and Incident Response Kit files (specifically docs/standards-alignment.md, docs/scenarios/index.md, and templates/tabletop-readiness-checklist.csv) and the high-level, non-sensitive readiness gap themes I list below. Do not invent CoSN CR item numbers, maturity level labels, or technical vulnerabilities.

Task:
1. Organize my high-level readiness gaps across CoSN's three CCRE roadmap stages (Build Your Foundation, Strengthen Your Team, Lead with Resilience) and the verified NIST CSF 2.0 Functions in docs/standards-alignment.md.
2. Recommend a prioritized 12-month quarterly sequence pairing specific kit scenarios (01 through 05), playbook updates, and templates to address those gaps.
3. For each quarter, list the exact tangible artifacts (such as dated AARs, updated offline rosters, or tested backup restore logs) that can serve as verifiable evidence for our next CoSN Cybersecurity Rubric review ("only mark levels supported by evidence").
4. Keep all placeholders intact and flag decisions that require Superintendent, Board, or Finance approval.

High-level readiness gap themes (do NOT paste vulnerability scans, IPs, configurations, or tool names):
[List 3 to 6 high-level themes, e.g., "Untested offline payroll plan; no recent tabletop with principals; vendor DPA inventory is decentralized; need standing contact with state CISO and CISA regional advisor"]
```

### 7. Prepare a Multi-Agency Joint Tabletop Planning Brief

*When to use:* 8 to 10 weeks before hosting a joint tabletop with city/county IT, state CISO staff, CISA regional advisors, or law enforcement.

```text
Use only the uploaded Cybersecurity Tabletop and Incident Response Kit files (specifically docs/multi-agency-coordination.md, docs/scenarios/facilitator-guide.md, and the uploaded scenario file). Never name real local agencies, cities, counties, or military units; keep generic role placeholders.

Task:
1. Draft a one-page invitation and planning brief for a 90-minute joint cybersecurity tabletop hosted by [District name] with [Generic partner list, e.g., city IT, county IT, state CISO liaison, and local law enforcement].
2. Include proposed CSF 2.0 objectives, a high-level run-of-show, proposed TLP information-sharing ground rules, and a pre-exercise preparation checklist using the 8 to 10 week timeline in docs/multi-agency-coordination.md.
3. Include a reminder that no student PII or live network credentials will be shared during the exercise and that legal counsel should review any formal MOU.
4. Keep all bracketed placeholders intact.
```

## Tips for Better Results

- **Sanitize before pasting, every single time:** Read your pasted notes once specifically looking for real names, school names, server names, IP addresses, vendor account IDs, or phone numbers before hitting send.
- **Work one task at a time:** Asking for a single tailored scenario or one anonymized AAR draft produces cleaner structure than asking for an entire emergency binder in one prompt.
- **Keep the kit open side by side:** Verify NIST CSF 2.0 Category IDs, severity levels, and legal-review disclaimers directly against the repository files before sharing drafts with leadership.
- **Never use AI during an active `SEV-1` crisis without counsel clearance:** During an active real-world incident, stick to your printed offline checklists, your panel IR firm, and breach counsel. Use AI assistants for **pre-incident preparation** and **anonymized post-exercise improvement**, not live forensic analysis.

## Related Kit Resources

- [Start Here in 15 Minutes](../start-here.md) (No-AI, No-GitHub Path)
- [Download AI Prompt Bundle (.zip)](../downloads/district-cybersecurity-tabletop-kit-ai-prompt-bundle.zip)
- [Documentation Hub](index.md)
- [Standards Alignment Crosswalk](standards-alignment.md)
- [Incident Response Playbook](incident-response-playbook.md)
- [Tabletop Scenarios Hub](scenarios/index.md)
- [Facilitator Guide](scenarios/facilitator-guide.md)
- [Role Cards](role-cards.md)
- [Multi-Agency Coordination Guide](multi-agency-coordination.md)
- [After-Action Report Template](../templates/after-action-report.md)
- [Communications Templates](../templates/comms-templates.md)
- [Customizing This Kit](../CUSTOMIZE.md)
