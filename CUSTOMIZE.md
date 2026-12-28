# Customizing This Kit

This guide helps your district adapt the **Cybersecurity Tabletop and Incident Response Kit** into a local operational binder and annual tabletop training program.

## Step 1: Replace Bracketed Placeholders

Search the Markdown, CSV, and printable files you adopt for bracketed placeholders like `[District name]` and replace them with your local details. Keep a printed copy of your completed contact roster and first-hour checklist in an offline physical binder so you can still reach people if email and cloud storage are unavailable.

| Placeholder | What to Enter | Example |
| :--- | :--- | :--- |
| `[District name]` | Official name of your school district | Oak Ridge Public Schools |
| `[Superintendent name]` | Superintendent or acting executive authority | Dr. Jordan Taylor |
| `[CIO / IT Director name]` | Primary technical incident commander | Alex Morgan, Director of Technology |
| `[Cybersecurity Lead name]` | Lead analyst or security coordinator (or IT Director in smaller districts) | Casey Patel, Information Security Lead |
| `[Out-of-band bridge / phone line]` | Non-district conference bridge or SMS group that works when email is down | Secondary voice bridge + printed phone tree |
| `[Cyber insurer 24/7 hotline]` | Policy carrier breach hotline and policy number | Carrier 24/7 Hotline + Policy # |
| `[IT help desk / reporting channel]` | Internal URL, phone number, or email for reporting suspicious activity | helpdesk@example.k12.us / ext. 4357 |
| `[Public status URL]` | External-hosted status page or backup social channel | status.example.k12.us |
| `[Date and time]` | Local timestamp plus time zone (or UTC for technical logs) | 2026-10-14 07:15 CT |

## Step 2: Populate Your Offline Contact Roster

1. Open [templates/contact-roster.csv](templates/contact-roster.csv) in your spreadsheet tool.
2. Fill in a **primary** and **backup** person for all eight internal incident role cards described in [docs/role-cards.md](docs/role-cards.md), including a **Pre-Named Isolation Authority (Designated Backup)** authorized to isolate systems if the Superintendent or CIO / IT Director cannot be reached. In smaller districts where one person wears multiple hats (for example, IT Director and Cybersecurity Lead), document that clearly and identify who backs them up during travel or leave.
3. Add verified external contacts from [docs/multi-agency-coordination.md](docs/multi-agency-coordination.md): your cyber insurance 24/7 hotline, pre-approved incident response firm and breach counsel (if designated by your insurer), city and county IT peers, state CISO or state IT agency, MS-ISAC, CISA regional staff, local law enforcement, and your regional FBI field office.
4. Print copies for the Superintendent, CIO, Cybersecurity Lead, Legal Counsel, and Communications Lead, and review the roster every six months.

## Step 3: Confirm Severity Thresholds and Decision Authority

Review the SEV-1 to SEV-4 matrix in [docs/incident-response-playbook.md](docs/incident-response-playbook.md). Every operational threshold in this kit is labeled **Kit default (set locally)**. Confirm with your Superintendent, CIO, and Legal Counsel:

- Who can authorize taking core networks, student information systems, or building internet access offline during a school day (and who holds written pre-authorized backup authority under Role Card 8 if primary leadership is unreachable).
- Pre-approved emergency security patching outside scheduled maintenance windows: have the Superintendent, IT leadership, and designated backup sign [templates/emergency-patch-preauthorization.md](templates/emergency-patch-preauthorization.md) ([Printable PDF](printables/emergency-patch-preauthorization.pdf)) ahead of time and store a signed copy offline.
- Which severity levels automatically notify the Superintendent, Board President, Legal Counsel, and Cyber Insurance carrier.
- Your district's policy on ransom demands, aligned with FBI and CISA guidance discouraging payment and confirming who must be at the table if a threat actor makes a demand.
- State-specific breach notification windows and student privacy reporting obligations (confirm with legal counsel).

## Step 4: Pair Your Baseline Assessment with an Annual Tabletop Cadence

1. Start with the free **CoSN Cybersecurity Rubric (CR) for Education** (see [docs/standards-alignment.md](docs/standards-alignment.md)) to establish an honest baseline maturity picture. Remember CoSN's rule: only mark levels supported by evidence.
2. Pick one scenario from [docs/scenarios/index.md](docs/scenarios/index.md) that targets your highest-priority gaps.
3. Run a 60 to 90 minute exercise using [docs/scenarios/facilitator-guide.md](docs/scenarios/facilitator-guide.md), capture decisions in [templates/incident-log.csv](templates/incident-log.csv), and complete [templates/after-action-report.md](templates/after-action-report.md) within 10 business days.
4. Save the completed after-action report and updated playbook as documented evidence when you next review your CCRE Cybersecurity Rubric ratings.
5. Aim for at least two tabletops per school year (for example, one internal IT and Cabinet drill in the fall and one multi-agency or vendor-focused drill in the spring).

## Step 5: Rebuild the Static Site and Printables (Optional)

If you edit Markdown files or printable layouts and host an internal copy of this kit, rebuild all HTML pages and printables from the repository root:

```bash
cd tools && npm install && cd ..
node tools/build-site.mjs
node tools/render-printables.mjs
node tools/check-site.mjs
```

See [tools/README.md](tools/README.md) for generator details.
