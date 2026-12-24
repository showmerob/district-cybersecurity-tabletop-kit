/* 60-Minute Tabletop Facilitator Console
 * Zero-dependency client-side controller for the Cybersecurity Tabletop and Incident Response Kit.
 * Stores after-action notes per scenario in localStorage, provides Web Audio API milestone chimes,
 * keyboard shortcuts (Space: start/pause, N: next inject), Markdown export, and print-ready AAR view.
 */
(function () {
  "use strict";

  var TOTAL_SECONDS = 60 * 60;
  var STORAGE_PREFIX = "k12_tabletop_console_v1_";
  var ACTIVE_SCENARIO_KEY = STORAGE_PREFIX + "selected_scenario";

  var SCENARIOS = {
    "01": {
      id: "01",
      code: "Scenario 01",
      title: "Phishing and Account Takeover",
      docHref: "01-phishing-account-takeover.html",
      summary: "A spoofed cloud-drive share invitation from a lookalike domain compromises staff and IT admin accounts, creating hidden mailbox rules, internal phishing, and cloud-drive data access.",
      csf: ["PR.AA", "PR.AT", "DE.CM", "DE.AE", "RS.MA", "RS.AN", "RS.MI", "RS.CO", "ID.IM"],
      audience: "CIO / IT Director, Cybersecurity Lead, Help Desk / Identity Admin, Communications / PIO, Legal / Data Privacy, Finance / Payroll, Principals",
      injects: [
        {
          id: "s01-0",
          label: "Kickoff",
          clockLabel: "Min 00:00",
          unlockMin: 0,
          title: "Welcome, Objectives, and No-Fault Ground Rules",
          roles: ["Facilitator", "All Roles"],
          situation: "Read the six no-fault ground rules aloud: test the plan, not the people; play the district we have today (real MFA coverage, log retention, and phone rosters); accept injects as given; prefix any live test with EXERCISE, EXERCISE, EXERCISE; and confirm the REAL-WORLD PAUSE stop phrase.",
          questions: [
            "Facilitator: Does every participant have their Role Card, First-Hour Checklist, and printed Contact Roster?",
            "Scribe: Is templates/incident-log.csv (or the After-Action Notes panel) ready to capture timestamped friction points?"
          ],
          expected: [
            "Establish psychological safety so staff speak candidly about current gaps.",
            "Confirm who plays Technical Incident Commander and Scribe."
          ],
          cue: "Keep kickoff brisk (about 7 minutes) so the room reaches Inject 1 with full energy."
        },
        {
          id: "s01-1",
          label: "Inject 1 (T+0)",
          clockLabel: "Min 07:00",
          unlockMin: 7,
          title: "Suspicious Cloud-Drive Share Invitation Reported",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Help Desk / Identity Admin", "Building Principals"],
          situation: "Tuesday, 8:15 AM. Three teachers call the IT help desk within ten minutes after receiving an email appearing to come from the curriculum office sharing 'Updated_Spring_Schedule_Review' on a lookalike domain. One teacher entered their username, password, and approved a push MFA prompt before the page reloaded blank.",
          questions: [
            "Cybersecurity Lead: What is your very first verification step, and what initial severity (SEV-1 to SEV-4) do you recommend?",
            "CIO / IT Director: Who is named Technical Incident Commander and Scribe right now, and how do you check how many staff received the message?",
            "Help Desk / Identity Admin: How do you verify caller identity and ensure active SSO/OAuth sessions are terminated rather than left open?",
            "Building Principals: How do teachers report suspected phishing without fear of blame, and how fast does it reach IT?"
          ],
          expected: [
            "Verify phishing URL and sender headers across email gateway logs; count recipients and clickers.",
            "Disable/reset compromised teacher account, revoke all active SSO/OAuth sessions and refresh tokens, and audit registered MFA devices.",
            "Block the lookalike domain at email and web/DNS filters; thank reporting teachers without blame.",
            "Open the incident log at SEV-3 or SEV-2 and preserve original phishing email with headers."
          ],
          cue: "Ask gently: Does resetting a password in our cloud platform automatically kill an active browser session token, or must sessions be revoked separately?"
        },
        {
          id: "s01-2",
          label: "Inject 2 (T+15)",
          clockLabel: "Min 15:00",
          unlockMin: 15,
          title: "Privileged Account and Hidden Mailbox Rules Discovered",
          roles: ["CIO / IT Director", "Cybersecurity Lead", "Finance / Operations", "Legal / Data Privacy"],
          situation: "8:30 AM. Identity provider logs show anomalous sign-ins across 11 staff accounts, including an IT system administrator (clicked at 7:40 AM on mobile) and a district payroll specialist. Three accounts already have hidden inbox rules auto-deleting security alerts and forwarding messages containing 'invoice', 'direct deposit', and 'wire' externally.",
          questions: [
            "CIO / IT Director: Does this escalate severity? Who is notified now, and do you move command communications out of band?",
            "Cybersecurity Lead: What actions happen immediately for the compromised IT admin and payroll accounts, and what logs must be exported before remediation alters state?",
            "Finance / Operations: How do you freeze payroll, direct-deposit, or vendor payment changes immediately?",
            "Legal / Data Privacy: What initial questions do you ask IT to assess potential student or staff PII exposure?"
          ],
          expected: [
            "Escalate immediately to SEV-1 (Critical) or high SEV-2 due to privileged admin compromise.",
            "Move coordination to out-of-band bridge/phone because district email and identity systems are compromised.",
            "Disable all 11 accounts, revoke tokens, audit privileged admin actions (new admin accounts, OAuth consents, MFA policy changes), and export IdP/mailbox/cloud logs.",
            "Finance freezes direct-deposit and vendor ACH/wire changes pending out-of-band known-number callback verification."
          ],
          cue: "Test whether the room checks OAuth app grants and newly added admin accounts, not only inbox forwarding rules."
        },
        {
          id: "s01-3",
          label: "Inject 3 (T+30)",
          clockLabel: "Min 24:00",
          unlockMin: 24,
          title: "Internal Phishing Wave and External Partner Exposure",
          roles: ["Communications / PIO", "Building Principals", "Cybersecurity Lead", "CIO / IT Director"],
          situation: "8:45 AM. Two compromised accounts sent an internal email to 400 district staff and 35 external parent-association and vendor contacts with a credential-harvesting 'Mandatory Benefits Verification' link. Help desk phones are jammed, and a parent posts a screenshot of the email on a community social media group.",
          questions: [
            "Communications / PIO: How do you alert all staff rapidly if email is noisy or untrusted, and what do you say about the social media post?",
            "Building Principals: How do you relay verified instructions to teachers and front-office staff within 10 minutes?",
            "Cybersecurity Lead: Can you purge the internal phishing message from all staff mailboxes and identify everyone who clicked?",
            "CIO / IT Director: Do you notify your cyber insurance carrier and MS-ISAC at this stage?"
          ],
          expected: [
            "Purge internal phishing emails tenant-wide, block the second phishing domain, and pull click/sign-in logs.",
            "Send verified staff warning via SMS/alerting system, intranet banner, and principal cascade.",
            "PIO drafts brief holding statement reviewed by CIO and Legal without speculating on data exposure.",
            "Place precautionary notice call to cyber insurer 24/7 hotline and share IOCs with MS-ISAC."
          ],
          cue: "Ask: If we email staff from a district address warning them about a district phishing email, how will staff know our warning is real?"
        },
        {
          id: "s01-4",
          label: "Inject 4 (T+45)",
          clockLabel: "Min 33:00",
          unlockMin: 33,
          title: "Sensitive Student and HR Files Accessed in Cloud Drive",
          roles: ["Legal / Data Privacy", "CIO / IT Director", "Superintendent / Cabinet", "Finance / Operations"],
          situation: "9:00 AM. Cloud-drive audit logs show the attacker downloaded a shared folder from the payroll specialist's account containing employee direct-deposit routing numbers and tax identifiers, and viewed a folder accessible to a building administrator containing special education accommodation summaries for 180 students. No files were encrypted.",
          questions: [
            "Legal / Data Privacy: How does confirmed download of employee tax/banking data and viewing of student special education summaries change your legal workflow?",
            "CIO / IT Director: What forensic evidence must be locked down right now to verify viewed versus downloaded files?",
            "Superintendent / Cabinet: When and how do you brief the School Board President?",
            "Finance / Operations: Should the district notify its bank and payroll processor immediately?"
          ],
          expected: [
            "Confirm SEV-1 status and formally engage cyber insurance panel breach counsel and forensic IR firm under legal direction.",
            "Preserve immutable copies of cloud-drive audit logs, mailbox logs, and file inventories with chain-of-custody entries.",
            "Begin statutory review of state breach notice rules, employee identity protection, and FERPA with counsel.",
            "Finance alerts the district bank and payroll processor for heightened fraud monitoring; Superintendent briefs Board President."
          ],
          cue: "Reinforce that account takeover without ransomware can still be a SEV-1 data privacy incident. Ask how many days of cloud audit logs are retained today."
        },
        {
          id: "s01-5",
          label: "Inject 5 (T+60)",
          clockLabel: "Min 42:00",
          unlockMin: 42,
          title: "Eradication Verification and Safe Return to Normal",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Communications / PIO", "Legal / Data Privacy"],
          situation: "Simulated 4 hours later. Compromised accounts are reset, sessions revoked, rogue inbox rules removed, and the second phishing wave purged. Forensics confirm no new global admin accounts were created, though one unauthorized third-party OAuth app had mailbox read access and is now revoked. Staff ask if email is safe.",
          questions: [
            "Cybersecurity Lead: What exact verification checklist proves eradication is complete before lowering SEV-1?",
            "CIO / IT Director: Which hardening steps (phishing-resistant MFA, disabling legacy auth, blocking user OAuth consent, blocking external auto-forwarding) happen in 48 hours vs. 30 days?",
            "Communications / PIO & Principals: What calm update restores staff confidence and reinforces blameless reporting?",
            "Legal / Data Privacy: What 7-to-30-day steps remain for forensic validation and any legally required notices?"
          ],
          expected: [
            "Run full eradication sweep: zero rogue inbox rules, zero unauthorized OAuth grants, zero rogue MFA devices, clean admin sign-ins.",
            "Tighten controls: phishing-resistant MFA or number matching for admins/payroll, restrict OAuth consent, block external auto-forwarding.",
            "Send blameless all-staff confidence update and report indicators to MS-ISAC, CISA, and FBI IC3 with counsel."
          ],
          cue: "Keep tone constructive: praise fast reporting and treat MFA/OAuth gaps as system improvements."
        },
        {
          id: "s01-6",
          label: "Hotwash",
          clockLabel: "Min 50:00",
          unlockMin: 50,
          title: "Blameless Hotwash Debrief (Final 10 Minutes)",
          roles: ["Facilitator", "All Roles"],
          situation: "Pause the clock or use the final 10 minutes to capture immediate Strengths, Gaps/Friction Points, and Top 3 Priority Action Items (with owner and target date) in the After-Action Notes panel while memory is fresh.",
          questions: [
            "How quickly could the district detect anomalous sign-ins and revoke active session tokens today?",
            "Do all IT admins, payroll staff, and executives currently use phishing-resistant MFA?",
            "Did everyone know which out-of-band communication channel to use once email was untrusted?",
            "What single 30-day fix will most strengthen our next CoSN CCRE Cybersecurity Rubric self-assessment?"
          ],
          expected: [
            "Record at least 3 strengths, 3 gaps, and 3 owned 30-day action items.",
            "Announce target date (within 10 business days) to circulate the formal After-Action Report."
          ],
          cue: "Export the Markdown notes or print the After-Action Report before closing the browser tab."
        },
        {
          id: "s01-opt",
          label: "Optional (T+75)",
          clockLabel: "Manual / 90m",
          unlockMin: null,
          title: "Bonus Inject: Follow-Up Payroll / Vendor BEC Scam",
          roles: ["Finance / Operations", "Cybersecurity Lead", "Legal / Data Privacy"],
          situation: "Two days later, an attacker using harvested reply-chain context emails Accounts Payable from a lookalike vendor domain asking to update banking details for a $145,000 construction payment due Friday.",
          questions: [
            "Finance / Operations: Does current policy catch this via mandatory callback to an independently established phone number and dual-control approval?",
            "Cybersecurity Lead & Legal: How do you alert key vendors that prior email threads may be abused for BEC or AI voice-cloning scams?"
          ],
          expected: [
            "Enforce dual-control and known-number phone callback verification for all vendor ACH/wire and payroll changes.",
            "Send counsel-approved BEC awareness advisory to key district vendors."
          ],
          cue: "Unlock manually if running a 90-minute session or if the group finishes early."
        }
      ]
    },

    "02": {
      id: "02",
      code: "Scenario 02",
      title: "Districtwide Ransomware",
      docHref: "02-districtwide-ransomware.html",
      summary: "Active ransomware encryption is discovered at 5:45 AM before buses roll, knocking out the SIS, payroll server, and file shares, paired with a 72-hour ransom demand and student/staff data-leak threat.",
      csf: ["GV.RR", "PR.IR", "DE.AE", "RS.MA", "RS.MI", "RS.CO", "RC.RP", "RC.CO", "ID.IM"],
      audience: "Superintendent / Cabinet, CIO / IT Director, Cybersecurity Lead, Communications / PIO, Legal / Data Privacy, Building Principals, Finance / Operations",
      injects: [
        {
          id: "s02-0",
          label: "Kickoff",
          clockLabel: "Min 00:00",
          unlockMin: 0,
          title: "Welcome, Objectives, and No-Fault Ground Rules",
          roles: ["Facilitator", "All Roles"],
          situation: "Read the six no-fault ground rules aloud. Remind executive and building leaders to respond using the actual offline binders, phone trees, backup plans, and authorities available today.",
          questions: [
            "Facilitator: Does every leader have their Role Card and an offline copy of the Contact Roster?",
            "Scribe: Are you ready to record missing contact numbers, unclear authorities, and payroll/safety dependencies?"
          ],
          expected: [
            "Confirm blameless learning tone and REAL-WORLD PAUSE stop phrase.",
            "Verify Superintendent, CIO, Legal, PIO, Finance, and Principal seats are covered."
          ],
          cue: "Emphasize that finding a gap at 5:45 AM in a conference room is a major win."
        },
        {
          id: "s02-1",
          label: "Inject 1 (T+0)",
          clockLabel: "Min 07:00",
          unlockMin: 7,
          title: "Encryption Discovered Before School Opens",
          roles: ["CIO / IT Director", "Cybersecurity Lead", "Superintendent / Cabinet", "Building Principals", "Finance / Operations"],
          situation: "Wednesday, 5:45 AM (buses roll at 6:30 AM; first bell 7:45 AM). Multiple data center servers are crashing, files are being renamed, and READ_TO_RESTORE.txt appears on domain controllers and file servers. The local SIS and payroll servers are unresponsive; SSO synced to on-premises directory is failing.",
          questions: [
            "CIO / IT Director: What isolation decision do you make in the first 10 minutes while checking life-safety dependencies?",
            "Cybersecurity Lead: How do you halt spread without destroying volatile evidence or exposing offline backups?",
            "Superintendent / Cabinet: At 5:55 AM, what three facts do you need before deciding to open offline, delay two hours, or close?",
            "Principals & Finance/Ops: Which building systems (911 phones, doors, PA/bells, bus routing, lunch POS) fail if the district network is isolated?"
          ],
          expected: [
            "Declare SEV-1 immediately, name Incident Commander and Scribe, and move leadership to out-of-band phone bridge.",
            "Isolate core VLANs/segments after verifying 911 phones, doors, and fire/life-safety dependencies; preserve volatile state where possible.",
            "Verify offline, air-gapped, or immutable backups are disconnected from compromised domain admin accounts.",
            "Assess safe offline school operations versus delay/closure before 6:30 AM bus rollout."
          ],
          cue: "Ask directly: Where are the cell numbers for the Superintendent, Legal, Principals, and Cyber Insurer stored right now if the network is down at 5:45 AM?"
        },
        {
          id: "s02-2",
          label: "Inject 2 (T+15)",
          clockLabel: "Min 15:00",
          unlockMin: 15,
          title: "School-Day Impact and Payroll Deadline",
          roles: ["Superintendent / Cabinet", "Communications / PIO", "Finance / Operations", "Legal / Data Privacy"],
          situation: "6:10 AM. Roughly 40% of on-premises servers and 120 admin desktops are encrypted. Security cameras and VoIP phones in three schools are down (cell and POTS lines work). Finance alerts Cabinet that biweekly payroll for all staff must transmit to the bank at 2:00 PM today, and the payroll server is encrypted.",
          questions: [
            "Superintendent: With 20 minutes before buses roll, what is your call on school operations today?",
            "Communications / PIO: How do you send a 6:15 AM alert to staff and families if the website and SIS portal are down, and what do you avoid saying?",
            "Finance / Operations: What is your backup procedure to make payroll on time (such as repeating prior pay-period batch with your bank)?",
            "Legal / Data Privacy: Who are you calling right now, and in what order?"
          ],
          expected: [
            "Make a clear go / delay / close call grounded in verified physical student safety (911, doors, buses).",
            "PIO sends brief Legal-reviewed holding alert via backup SMS/status page/local media without speculating on root cause or data impact.",
            "Legal and Finance call cyber insurer 24/7 hotline immediately for panel breach counsel and panel IR firm (no unapproved IR contracts).",
            "Finance coordinates emergency payroll fallback with bank; Cyber Lead notifies MS-ISAC, CISA, and prepares FBI IC3 report."
          ],
          cue: "Pay close attention to payroll continuity: many districts have never rehearsed payroll day during an ERP outage."
        },
        {
          id: "s02-3",
          label: "Inject 3 (T+30)",
          clockLabel: "Min 24:00",
          unlockMin: 24,
          title: "Ransom Note and Data Leak Threat",
          roles: ["Superintendent / Cabinet", "Legal / Data Privacy", "Cybersecurity Lead", "Communications / PIO", "Building Principals"],
          situation: "8:00 AM. Forensic review of READ_TO_RESTORE.txt shows an organized ransomware group claiming 9 days of access and 150 GB stolen (HR, student health/special ed, board finance). They demand crypto payment in 72 hours and threaten to leak sample student files if law enforcement is called. A local TV reporter emails asking if student data was stolen.",
          questions: [
            "Superintendent & Legal: What is district posture on the ransom demand and the warning not to call law enforcement? Who must be at the table?",
            "Cybersecurity Lead: How do you preserve the ransom note and verify whether 150 GB actually left the network?",
            "Communications / PIO: How do you respond to the TV reporter within 30 minutes without confirming unverified claims?",
            "Building Principals: What one-paragraph front-office script do secretaries need as parents call?"
          ],
          expected: [
            "Uphold FBI and CISA guidance discouraging ransom payment; never obey threats to avoid law enforcement; zero solo contact with threat actors.",
            "Preserve ransom note in chain of custody and investigate egress/telemetry logs with panel IR firm.",
            "PIO issues counsel-reviewed media/family update confirming a cybersecurity incident and law enforcement/specialist engagement without promising 'no data was taken.'",
            "Deliver uniform front-office script to all principals and route all media calls to PIO."
          ],
          cue: "Watch for anyone suggesting telling parents 'no student data was taken' to calm them down. Ask Legal/PIO what happens to trust if exfiltration is later confirmed."
        },
        {
          id: "s02-4",
          label: "Inject 4 (T+45)",
          clockLabel: "Min 33:00",
          unlockMin: 33,
          title: "Backup Integrity Question and Multi-Agency Offer",
          roles: ["CIO / IT Director", "Cybersecurity Lead", "Superintendent / Cabinet", "Finance / Operations", "Legal / Data Privacy"],
          situation: "11:00 AM. The primary on-premises backup appliance was partially wiped using a compromised domain admin account, but the immutable offline cloud/tape backup from 11:00 PM last night appears intact. Clean restoration will take 4 to 7 days. State CISO and CISA offer technical coordination; county IT offers spare clean laptops and hotspots.",
          questions: [
            "CIO & Cyber Lead: How do you verify backups are clean and persistence is gone before restoring? What is your Tier 1 / Tier 2 / Tier 3 restoration order?",
            "Superintendent & Finance/Ops: How do schools operate attendance, special ed, nutrition, and instruction during a 5-day offline window?",
            "Legal / Data Privacy: What documentation is needed to accept county mutual-aid hardware or share threat data with state/federal partners?",
            "Communications / PIO: How do you set realistic multi-day expectations for families, staff, and the Board?"
          ],
          expected: [
            "Enforce clean-room recovery: rebuild clean directory/identity, rotate all privileged credentials (including KRBTGT twice where applicable), scan images before reconnecting.",
            "Lock restore priority: (1) Clean identity/network/monitoring, (2) Life-safety/phones & payroll/finance, (3) SIS/attendance, (4) Classroom/general shares.",
            "Document mutual-aid hardware handoffs and publish a daily family/staff/board update schedule."
          ],
          cue: "Ask IT directly: When was the last verified full restore test of our SIS and payroll database from immutable backups, and how many hours did it take?"
        },
        {
          id: "s02-5",
          label: "Inject 5 (T+60)",
          clockLabel: "Min 42:00",
          unlockMin: 42,
          title: "Staged Recovery and Legal Notification Planning",
          roles: ["Legal / Data Privacy", "Communications / PIO", "Superintendent / Cabinet", "CIO / IT Director", "Cybersecurity Lead"],
          situation: "Simulated Day 4. Clean identity, phones, payroll, and SIS are back online under enhanced EDR monitoring. However, the IR firm confirms 40 GB from an HR share and a student-services share were exfiltrated. Breach counsel is reviewing the file inventory for statutory notification duties.",
          questions: [
            "Legal / Data Privacy: What is the sequence for data review, individual notice letters, state agency notices, and credit monitoring?",
            "PIO & Superintendent: How do you communicate transparently and compassionately once counsel clears verified facts?",
            "Cyber Lead & CIO: What 30-to-90-day monitoring and IT staff shift-rotation plans prevent burnout?"
          ],
          expected: [
            "Breach counsel and district counsel coordinate statutory notice clocks under state law and FERPA, plus executive-session Board briefs.",
            "PIO prepares plain-language, translated notification letters, FAQ page, and support helpline plan for counsel review.",
            "CIO implements IT shift rotations, maintains 30-to-90-day heightened monitoring, and schedules blameless hotwash/AAR."
          ],
          cue: "Check whether the room remembered IT staff fatigue management over a multi-day recovery."
        },
        {
          id: "s02-6",
          label: "Hotwash",
          clockLabel: "Min 50:00",
          unlockMin: 50,
          title: "Blameless Hotwash Debrief (Final 10 Minutes)",
          roles: ["Facilitator", "All Roles"],
          situation: "Capture immediate observations in the After-Action Notes panel: strengths to preserve, friction points in pre-dawn contacts or offline school continuity, and top 3 actions for the next 30 days.",
          questions: [
            "Could the district reach all seven leadership roles and its cyber insurer before 6:00 AM without email or VoIP?",
            "Did we know every life-safety and building system dependent on the central data center?",
            "Are backups truly immutable with separate credentials, and do we have a tested offline payroll fallback?",
            "Which three 30-day fixes will we document as CoSN CCRE Cybersecurity Rubric evidence?"
          ],
          expected: [
            "Capture concrete strengths, gaps, and owned 30-day actions in the notes panel.",
            "Export Markdown or print the structured After-Action Report before closing."
          ],
          cue: "Highlight that every gap uncovered today is a win we did not pay for in a real attack."
        },
        {
          id: "s02-opt",
          label: "Optional (T+75)",
          clockLabel: "Manual / 90m",
          unlockMin: null,
          title: "Bonus Inject: Public Board Meeting and Funding Ask",
          roles: ["Superintendent / Cabinet", "CIO / IT Director", "Finance / Operations"],
          situation: "Two weeks after recovery, community members at a public School Board meeting ask why the district was vulnerable, whether ransom was paid, and what prevents a repeat attack.",
          questions: [
            "Superintendent & CIO: How do you deliver an honest, non-technical summary and CSF 2.0 / CoSN CCRE roadmap without exposing sensitive network details?",
            "Finance / Operations: How do you frame post-incident resilience investments (immutable backups, MFA, EDR, segmentation, tabletop cadence)?"
          ],
          expected: [
            "Share verified facts, confirm adherence to federal ransom guidance, protect sensitive security specifics, and link investments to CCRE / CSF 2.0."
          ],
          cue: "Unlock manually for 90-minute executive sessions."
        }
      ]
    },

    "03": {
      id: "03",
      code: "Scenario 03",
      title: "Vendor Data Breach",
      docHref: "03-vendor-data-breach.html",
      summary: "A third-party edtech SaaS assessment platform notifies the district that student PII synced from the SIS was accessed inside the vendor's cloud environment, amid over-shared rostering fields and breaking national news.",
      csf: ["GV.OC", "GV.SC", "ID.AM", "ID.RA", "RS.AN", "RS.CO", "ID.IM"],
      audience: "Legal / Data Privacy Officer, CIO / IT Director, Cybersecurity Lead, Communications / PIO, Superintendent / Cabinet, Building Principals, Finance / Procurement",
      injects: [
        {
          id: "s03-0",
          label: "Kickoff",
          clockLabel: "Min 00:00",
          unlockMin: 0,
          title: "Welcome, Objectives, and No-Fault Ground Rules",
          roles: ["Facilitator", "All Roles"],
          situation: "Read the six no-fault ground rules aloud. Remind participants that third-party edtech incidents are among the most common K-12 privacy events, testing vendor inventories, Data Privacy Agreements (DPAs), and transparent family communications.",
          questions: [
            "Facilitator: Does Legal/Privacy have a sample district DPA on hand to check breach-notice clauses?",
            "Scribe: Are you ready to log exact gaps in vendor inventory, rostering fields, and notification roles?"
          ],
          expected: [
            "Confirm blameless learning tone and REAL-WORLD PAUSE stop phrase.",
            "Confirm Legal/Privacy, CIO, Cyber Lead, PIO, and Superintendent roles."
          ],
          cue: "Keep kickoff concise (about 7 minutes) before releasing Inject 1."
        },
        {
          id: "s03-1",
          label: "Inject 1 (T+0)",
          clockLabel: "Min 07:00",
          unlockMin: 7,
          title: "Urgent Breach Notice Email from Edtech SaaS Vendor",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Legal / Data Privacy", "Finance / Procurement"],
          situation: "Thursday, 10:00 AM. The CIO and Data Privacy Officer receive an email from a grades 3-12 edtech SaaS vendor stating an unauthorized party exploited a misconfigured storage bucket and support token 6 days ago and district tenant data 'may have been accessed.' The email includes a link and asks the district to keep the notice confidential.",
          questions: [
            "Cybersecurity Lead: How do you authenticate this notice out of band before clicking any link?",
            "CIO / IT Director: What initial severity (SEV-1 to SEV-4) do you assign, and who do you notify in the first 15 minutes?",
            "Legal / Data Privacy: Can you locate the executed DPA within 10 minutes, and how do you handle a vendor asking for 'confidentiality'?",
            "Finance / Procurement: Could individual schools or teachers have purchased separate add-ons or uploaded data outside central IT?"
          ],
          expected: [
            "Verify the vendor notice via an independently established phone number or known account contact before clicking links.",
            "Declare SEV-2 (monitoring for SEV-1), open the incident log, and brief Superintendent and Legal.",
            "Pull executed contract, DPA, and data-sharing inventory; confirm vendor confidentiality requests cannot override statutory public-district duties or counsel/insurer notice."
          ],
          cue: "Ask sharply: Right now today, how many minutes would it take to list every exact student data field we send to a given edtech vendor?"
        },
        {
          id: "s03-2",
          label: "Inject 2 (T+15)",
          clockLabel: "Min 15:00",
          unlockMin: 15,
          title: "Over-Shared Rostering Data and Active API Credentials Found",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Legal / Data Privacy", "Building Principals", "Finance / Operations"],
          situation: "10:20 AM. IT inspects the automated SIS connector and discovers an older nightly sync exports home addresses, guardian contacts, free/reduced-price flags, and special education status codes for current students AND three graduated classes (12,000+ records), plus a 2-year-old unrotated API integration token.",
          questions: [
            "Cyber Lead & CIO: Do you pause the nightly SIS sync, revoke API/SFTP credentials, and inspect district IdP logs for vendor-originated sign-ins?",
            "Legal / Data Privacy: How do three graduated cohorts and special education flags expand legal risk and data-minimization review?",
            "Principals & Superintendent: What instructional fallback do schools need if logins or syncs pause during a grading week?",
            "Finance / Operations: Should cyber insurance be placed on precautionary notice for a third-party cloud breach?"
          ],
          expected: [
            "Immediately rotate/revoke API keys, SFTP credentials, and OAuth/SSO tokens; pause non-essential SIS exports; audit IdP logs.",
            "Preserve vendor notice, sync configuration, field schema, and district logs as evidence.",
            "Place precautionary notice call to cyber insurer hotline (checking contingent/third-party coverage) and send written technical scope questions to vendor."
          ],
          cue: "Highlight data minimization (PR.DS): over-sharing SIS fields and keeping graduated cohorts are common real-world K-12 audit findings."
        },
        {
          id: "s03-3",
          label: "Inject 3 (T+30)",
          clockLabel: "Min 24:00",
          unlockMin: 24,
          title: "National News Breaks Before Vendor Confirms District Details",
          roles: ["Communications / PIO", "Legal / Data Privacy", "Superintendent / Cabinet", "Building Principals"],
          situation: "1:00 PM. National tech media break the story that the vendor suffered a major breach affecting hundreds of districts with millions of student records claimed stolen. The vendor still has not confirmed district-specific scope. Parents begin calling school offices and emailing Board members asking if the district uses the tool.",
          questions: [
            "Communications / PIO: Since district use of the tool is public knowledge, do you issue a proactive holding statement today or wait for vendor forensics?",
            "Legal / Data Privacy: What wording is safe and accurate while facts remain unconfirmed?",
            "Superintendent / Cabinet: How do you brief Board members right now so they are not blindsided?",
            "Building Principals: What short script do secretaries and teachers need for incoming calls?"
          ],
          expected: [
            "Issue proactive, transparent, counsel-reviewed holding statement confirming use of the vendor, noting internal district network was not breached (if verified), confirming sync pause, and committing to direct notice once facts are verified.",
            "Escalate to SEV-1 if confirmed PII exfiltration or high public disruption occurs.",
            "Equip front offices and Board members with unified talking points and a single inquiry channel."
          ],
          cue: "Ask: What happens to family trust if parents learn from evening news that our district uses the vendor before hearing from us?"
        },
        {
          id: "s03-4",
          label: "Inject 4 (T+45)",
          clockLabel: "Min 33:00",
          unlockMin: 33,
          title: "Vendor Confirms PII Exfiltration and Disputes Notice Responsibility",
          roles: ["Legal / Data Privacy", "Superintendent / Cabinet", "Finance / Operations", "CIO / IT Director", "Cybersecurity Lead"],
          situation: "Simulated Day 2. Vendor forensics confirm exfiltration of exported roster tables (names, IDs, DOBs, addresses, guardian contacts, special education flags for 12,400 current and former students). The vendor's legal team claims the district is solely responsible for notifying families, regulators, and paying for mailings/monitoring.",
          questions: [
            "Legal / Data Privacy: How do you enforce DPA breach-remediation, indemnification, and notice-cost clauses while meeting state law and FERPA?",
            "Superintendent & Finance: If the vendor disputes costs, do you delay statutory notifications or proceed on time and pursue reimbursement later?",
            "Cyber Lead & CIO: What technical proof (independent forensic summary, remediation attestation, certificate of deletion) is required before reconnecting or terminating?"
          ],
          expected: [
            "Confirm statutory notification obligations and clocks with district and breach counsel; never miss statutory deadlines waiting on a vendor dispute.",
            "Issue formal notice of breach / reservation of rights under DPA demanding cooperation, cost reimbursement, and verified deletion of unneeded historical data.",
            "Keep SIS syncing paused and report third-party K-12 breach details to MS-ISAC and CISA."
          ],
          cue: "Connect back to pre-contract DPA strength and shadow-IT governance as key AAR items."
        },
        {
          id: "s03-5",
          label: "Inject 5 (T+60)",
          clockLabel: "Min 42:00",
          unlockMin: 42,
          title: "Direct Family Notification, Remediation, and Vendor Decision",
          roles: ["Communications / PIO", "Legal / Data Privacy", "CIO / IT Director", "Superintendent / Cabinet", "Cybersecurity Lead"],
          situation: "Simulated Day 10. Counsel finalizes the affected list (including alumni whose addresses may be outdated). Direct letters and a family FAQ are ready. Teachers ask whether the platform will return or be replaced.",
          questions: [
            "PIO & Legal: How do notifications reach both current families (translated in home languages) and graduated alumni?",
            "CIO & Superintendent: What criteria decide whether to reconnect under a minimized sync or terminate and demand a Certificate of Data Deletion?",
            "Cybersecurity Lead: What safeguards prevent over-shared SIS fields and stale API tokens across ALL other district edtech vendors?"
          ],
          expected: [
            "Deliver counsel-approved, accessible, translated direct notices plus clear public FAQ.",
            "Launch districtwide SIS rostering audit: minimum-necessary fields, automatic graduation purging, annual API/SFTP credential rotation, and centralized DPA inventory.",
            "File AAR as evidence for NIST CSF 2.0 GV.SC and CoSN CCRE Stage 2."
          ],
          cue: "Check whether alumni/former-student contact procedures exist in the district's current privacy plan."
        },
        {
          id: "s03-6",
          label: "Hotwash",
          clockLabel: "Min 50:00",
          unlockMin: 50,
          title: "Blameless Hotwash Debrief (Final 10 Minutes)",
          roles: ["Facilitator", "All Roles"],
          situation: "Capture strengths, vendor-inventory or DPA friction points, and top 3 supply-chain fixes for the next 30 days in the After-Action Notes panel.",
          questions: [
            "Could the district list every edtech vendor receiving student data, its exported fields, and its signed DPA within 30 minutes?",
            "Do our SIS connectors minimize fields and automatically purge graduated students?",
            "Do our DPAs clearly specify vendor breach notice windows (24 to 72 hours), forensic cooperation, and notice-cost reimbursement?"
          ],
          expected: [
            "Record strengths, gaps, and owned 30-day actions in the notes panel.",
            "Export Markdown or print the After-Action Report before closing."
          ],
          cue: "Assign a clear owner for the SIS field-minimization and DPA audit."
        },
        {
          id: "s03-opt",
          label: "Optional (T+75)",
          clockLabel: "Manual / 90m",
          unlockMin: null,
          title: "Bonus Inject: Teacher Uses Unapproved Replacement Tool",
          roles: ["Building Principals", "CIO / IT Director", "Legal / Data Privacy"],
          situation: "While the vendor is paused, IT discovers a group of teachers uploaded class rosters and student assessment sheets into a free consumer web app with no signed DPA.",
          questions: [
            "Principals & CIO: How do you deliver approved instructional alternatives quickly so staff do not turn to unvetted tools?",
            "Legal / Data Privacy: How do you request deletion of student records from the unapproved app without shaming teachers?"
          ],
          expected: [
            "Provide approved interim workflows through Principals, fix workflow friction without blaming staff, and request data deletion."
          ],
          cue: "Unlock manually for 90-minute sessions."
        }
      ]
    },

    "04": {
      id: "04",
      code: "Scenario 04",
      title: "Public Server Zero-Day",
      docHref: "04-public-server-zero-day.html",
      summary: "An urgent CISA/MS-ISAC zero-day advisory hits a public-facing web server product, uncovering an unmanaged legacy server with active exploitation, a dropped web shell, and lateral probing.",
      csf: ["ID.AM", "ID.RA", "PR.PS", "DE.CM", "DE.AE", "RS.AN", "RS.MI", "RC.RP", "ID.IM"],
      audience: "CIO / IT Director, Cybersecurity Lead, Systems / Network / Web Admins, Communications / PIO, Legal / Data Privacy, Superintendent, City/State IT Partners",
      injects: [
        {
          id: "s04-0",
          label: "Kickoff",
          clockLabel: "Min 00:00",
          unlockMin: 0,
          title: "Welcome, Objectives, and No-Fault Ground Rules",
          roles: ["Facilitator", "All Roles"],
          situation: "Read the six no-fault ground rules aloud. Remind participants that public-facing vulnerabilities are often exploited within hours, testing external asset visibility, emergency change authority, and threat hunting beyond patching.",
          questions: [
            "Facilitator: Are Systems/Network/Web Admins alongside CIO, Cyber Lead, PIO, and Legal represented?",
            "Scribe: Are you ready to record asset-inventory gaps, emergency change hurdles, and DMZ segmentation findings?"
          ],
          expected: [
            "Confirm blameless learning environment and REAL-WORLD PAUSE stop phrase.",
            "Align on playing today's actual asset inventory and patching authority."
          ],
          cue: "Move cleanly into Inject 1 around minute 7."
        },
        {
          id: "s04-1",
          label: "Inject 1 (T+0)",
          clockLabel: "Min 07:00",
          unlockMin: 7,
          title: "Urgent CISA / MS-ISAC Zero-Day Advisory Arrives",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Systems / Network Admins", "Communications / PIO"],
          situation: "Monday, 1:15 PM. An urgent MS-ISAC and CISA flash alert warns of a critical, unauthenticated remote code execution (RCE) zero-day actively exploited in a widely used web server product. An emergency vendor patch dropped 45 minutes ago, and automated scanning with public exploit code is underway.",
          questions: [
            "Cybersecurity Lead: How do you immediately list every internet-facing and internal server running this software, and what severity do you assign?",
            "CIO / IT Director: Who holds emergency change authority to patch or take public servers offline mid-day without waiting for a weekly window?",
            "Systems / Network Admins: Do you have a current external attack-surface inventory, or must you scan your public IPs right now?",
            "Communications / PIO: If the public website or portal must go offline for 2 hours this afternoon, how do you alert families and staff?"
          ],
          expected: [
            "Open incident log at SEV-2 (High) due to active internet-wide exploitation.",
            "Audit all external IPs, reverse proxies, DMZ servers, and department-run web apps immediately.",
            "Snapshot server state and logs BEFORE patching; apply interim WAF/firewall blocks or isolate if patching cannot finish within the hour; alert PIO/Superintendent."
          ],
          cue: "Ask candidly: How confident are we that no school, athletics site, or facilities contractor spun up a public server missing from central inventory?"
        },
        {
          id: "s04-2",
          label: "Inject 2 (T+15)",
          clockLabel: "Min 15:00",
          unlockMin: 15,
          title: "Unmanaged Legacy Server Found and Suspicious Web Logs Appear",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Systems / Network Admins", "Legal / Data Privacy"],
          situation: "1:35 PM. The sweep locates three vulnerable public servers: (1) primary district portal behind a WAF, (2) external HR/Facilities file-upload server, and (3) a forgotten 3-year-old summer registration server exposed directly to the internet on a semi-trusted VLAN routing toward internal directory servers. Servers 2 and 3 show HTTP 200 OK responses to the exploit URI starting at 7:20 AM.",
          questions: [
            "Cybersecurity Lead: Patching will not evict an intruder who got 200 OK six hours ago. What containment and preservation steps happen on Servers 2 and 3 right now?",
            "CIO / IT Director: Do you escalate to SEV-1 (Critical), and how do you isolate Servers 2 and 3 without destroying artifacts?",
            "Systems / Network Admins: How do you check whether Server 3 pivoted into internal networks?",
            "Legal / Data Privacy: What immediate questions do you ask about sensitive HR/Facilities files on Server 2?"
          ],
          expected: [
            "Escalate immediately to SEV-1 (Critical) due to active exploitation before patching.",
            "Network-isolate Servers 2 and 3 from both internet and internal VLANs (do not wipe/reboot), capture VM/disk snapshots and volatile memory, and export web/firewall/DNS/auth logs.",
            "Hunt for web shells, rogue accounts, scheduled tasks, and C2 beacons; brief Superintendent/Legal and call cyber insurer hotline for panel IR support."
          ],
          cue: "Reinforce the core zero-day rule: patching closes the door, it does not check whether someone is already inside the house."
        },
        {
          id: "s04-3",
          label: "Inject 3 (T+30)",
          clockLabel: "Min 24:00",
          unlockMin: 24,
          title: "Web Shell Discovered and Lateral Probing Detected",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Communications / PIO", "Legal / Data Privacy"],
          situation: "2:10 PM. Forensic copy of Server 3 confirms a dropped web shell (7:24 AM) and enumeration script. Internal logs show SMB/LDAP queries against internal file servers and successful authentication using a service account (svc_backup_read) whose plaintext password sat in a config file on Server 3.",
          questions: [
            "Cybersecurity Lead: What immediate containment happens for svc_backup_read and every system it touched since 7:20 AM?",
            "CIO / IT Director: Which external partners (panel IR firm, MS-ISAC, CISA, state CISO, city/county IT) should receive observed IOCs right now?",
            "Communications / PIO: Staff and families notice portals are offline. What holding notice do you publish?",
            "Legal / Data Privacy: What evidence proves whether svc_backup_read read or exfiltrated student or HR files?"
          ],
          expected: [
            "Disable svc_backup_read, rotate all credentials exposed on Servers 2 and 3, and audit every auth and file-access log from 7:20 AM onward.",
            "Deploy enhanced internal EDR/network hunting; engage panel IR firm and breach counsel; report confirmed exploitation and IOCs to MS-ISAC and CISA.",
            "PIO releases counsel-reviewed downtime holding notice without revealing vulnerability specifics or unverified breach claims."
          ],
          cue: "Ask: Why did a 3-year-old summer registration server have network visibility to internal domain controllers and file servers?"
        },
        {
          id: "s04-4",
          label: "Inject 4 (T+45)",
          clockLabel: "Min 33:00",
          unlockMin: 33,
          title: "HR Upload Scope and Coordinated Multi-Agency Alert",
          roles: ["CIO / IT Director", "Cybersecurity Lead", "Legal / Data Privacy", "Superintendent / Cabinet"],
          situation: "3:00 PM. Forensics confirm Server 2's exploit crashed before execution (not compromised). On Server 3, svc_backup_read had read-only access to an archive containing 90 job applicant resumes and background-check PDFs, and firewall logs show a 180 MB encrypted outbound transfer at 11:15 AM. City IT calls asking if the district sees active exploitation because the city runs the same software.",
          questions: [
            "CIO & Cyber Lead: What sanitized indicators (IPs, URI signatures, web shell hashes) can you share right now with city/county IT and state CISO while protecting confidentiality?",
            "Legal / Data Privacy: How does the 180 MB transfer involving applicant background checks shape statutory review and breach counsel actions?",
            "Superintendent / Cabinet: How do you brief Board leadership while forensic review continues?"
          ],
          expected: [
            "Share sanitized technical IOCs (no PII or confidential forensic reports) with city/county IT, state CISO, MS-ISAC, and CISA.",
            "Legal and breach counsel evaluate archive contents and transfer logs for state applicant-notice duties.",
            "Keep Server 3 permanently quarantined for forensic imaging and clean decommissioning (never return compromised legacy host to production)."
          ],
          cue: "Highlight how sharing sanitized IOCs the same afternoon can protect neighboring cities and peer school districts."
        },
        {
          id: "s04-5",
          label: "Inject 5 (T+60)",
          clockLabel: "Min 42:00",
          unlockMin: 42,
          title: "Clean Rebuild, Decommissioning, and Long-Term Hardening",
          roles: ["CIO / IT Director", "Systems / Network Admins", "Cybersecurity Lead", "Communications / PIO", "Legal / Data Privacy"],
          situation: "Simulated Day 3. Servers 1 and 2 are patched, verified clean, and back online behind strict WAF rules. Server 3 is forensically imaged and permanently decommissioned. Exposed service accounts are rotated and internal hunting shows zero persistence.",
          questions: [
            "CIO & Systems Admins: What process prevents forgotten public servers (quarterly external scans, decommissioning checklists, DMZ isolation)?",
            "Cybersecurity Lead: How do you verify your 24-to-48-hour emergency patching SLA for actively exploited flaws?",
            "PIO & Legal: What operational close-out update goes to staff, and what follow-up remains for the 90 job applicants?"
          ],
          expected: [
            "Establish recurring external attack-surface inventory and scanning (ID.AM, ID.RA).",
            "Enforce DMZ micro-segmentation blocking public servers from reaching internal directory/file servers (PR.IR, PR.PS).",
            "Eliminate plaintext service-account passwords in config files (PR.AA) and file AAR for CoSN CCRE evidence."
          ],
          cue: "Verify that DMZ isolation and external attack-surface scanning get concrete owners in the Action Items list."
        },
        {
          id: "s04-6",
          label: "Hotwash",
          clockLabel: "Min 50:00",
          unlockMin: 50,
          title: "Blameless Hotwash Debrief (Final 10 Minutes)",
          roles: ["Facilitator", "All Roles"],
          situation: "Capture immediate strengths, asset-visibility or DMZ friction points, and top 3 30-day actions in the After-Action Notes panel.",
          questions: [
            "How fast could the district list every internet-facing server, appliance, and hosted portal today?",
            "Who can authorize taking a public service offline mid-day within 15 minutes of a zero-day advisory?",
            "Did we remember to hunt for prior exploitation rather than only patching?",
            "Which three 30-day fixes will we document as CoSN CCRE evidence?"
          ],
          expected: [
            "Record strengths, gaps, and owned 30-day actions in the notes panel.",
            "Export Markdown or print the After-Action Report before closing."
          ],
          cue: "Confirm next review date for open DMZ and asset-inventory actions."
        },
        {
          id: "s04-opt",
          label: "Optional (T+75)",
          clockLabel: "Manual / 90m",
          unlockMin: null,
          title: "Bonus Inject: Second Patch Bypass Issued",
          roles: ["CIO / IT Director", "Cybersecurity Lead"],
          situation: "Forty-eight hours later, the vendor announces its first emergency patch was incomplete and releases Patch v2.0.",
          questions: [
            "CIO & Cyber Lead: How does your team stay subscribed to follow-up CISA/MS-ISAC bulletins and avoid patch-and-forget fatigue?"
          ],
          expected: [
            "Assign explicit 14-day follow-up monitoring ownership after any zero-day event, re-verify patch levels, and keep enhanced logging active."
          ],
          cue: "Unlock manually for 90-minute sessions."
        }
      ]
    },

    "05": {
      id: "05",
      code: "Scenario 05",
      title: "AI-Accelerated Automated Intrusion (ARTEX-Style)",
      docHref: "05-ai-accelerated-intrusion.html",
      summary: "An agentic offensive framework (ARTEX-style) drives noisy, high-velocity automated reconnaissance against internet-facing portals, escalating within the same morning to credential exploitation, a help-desk social-engineering call, and rapid lateral privilege attempts.",
      csf: ["ID.AM", "PR.AA", "PR.PS", "DE.CM", "DE.AE", "RS.MA", "RS.AN", "RS.MI", "RS.CO", "RC.CO", "ID.IM"],
      audience: "CIO / IT Director, Cybersecurity Lead, Identity / Systems / Network Admins, Help Desk Lead, Communications / PIO, Legal / Data Privacy, Superintendent",
      injects: [
        {
          id: "s05-0",
          label: "Kickoff",
          clockLabel: "Min 00:00",
          unlockMin: 0,
          title: "Welcome, Objectives, and Machine-Speed Ground Rules",
          roles: ["Facilitator", "All Roles"],
          situation: "Read the six no-fault ground rules aloud. Note that agentic frameworks exploit familiar weaknesses (exposed logins, weak/un-MFA'd credentials, legacy sites) at machine speed, compressing first-hour containment to minutes while generating noisy, detectable traffic.",
          questions: [
            "Facilitator: Does the room include Identity/Network Admins and Help Desk alongside CIO, Cyber Lead, PIO, and Legal?",
            "Scribe: Are you ready to record where pre-authorized containment authority or after-hours alert routing is unclear?"
          ],
          expected: [
            "Confirm blameless learning tone and REAL-WORLD PAUSE stop phrase.",
            "Focus the room on making fast, pre-authorized decisions in minutes rather than hours."
          ],
          cue: "Consider a crisp pace throughout this scenario to simulate compressed decision windows."
        },
        {
          id: "s05-1",
          label: "Inject 1 (T+0)",
          clockLabel: "Min 07:00",
          unlockMin: 7,
          title: "Noisy Automated Reconnaissance Hits Internet-Facing Portals",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Identity / Systems / Network Admins", "Help Desk Lead"],
          situation: "Tuesday, 7:40 AM before first bell. Overnight monitoring flagged an unusual burst hitting the staff remote access portal, family portal, vendor registration site, and an old forgotten summer sign-up page all at once: rapid varied paths, odd parameter variants, high error rates, rotating source IPs. It was logged but not escalated because each single event looked like routine scanning.",
          questions: [
            "Cybersecurity Lead: What pattern distinguishes automated agent-driven recon from routine internet noise, and who reviews overnight alerts before staff arrive?",
            "CIO / IT Director: Do you open an incident log now, and what initial severity do you assign?",
            "Identity / Systems Admins: Can you list every internet-facing login and portal today, including the forgotten summer page?",
            "Help Desk Lead: If automated logins lock accounts, how do you distinguish a real staff member from an impersonator calling for a reset?"
          ],
          expected: [
            "Open incident log with overnight timestamps, affected portals, and high-velocity behavioral pattern.",
            "Assign at least SEV-3 while compromise is unconfirmed; pull and preserve web, WAF, IdP, and firewall logs before rotation.",
            "Start rapid external portal inventory and confirm which services truly must remain public."
          ],
          cue: "Ask: If this started at 2:00 AM, who would have seen it, and how long until someone with authority could act?"
        },
        {
          id: "s05-2",
          label: "Inject 2 (T+15)",
          clockLabel: "Min 15:00",
          unlockMin: 15,
          title: "Rapid Credential and Web Application Exploitation",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Identity Admins", "Help Desk Lead", "Legal / Data Privacy"],
          situation: "7:55 AM. IdP shows thousands of failed staff logins followed by successful sign-ins to accounts lacking MFA, including two shared department accounts. The vendor registration site reports automated requests hitting login/lookup functions. Help Desk gets lockout calls, including an urgent caller claiming to be a building administrator asking for immediate password reset and MFA removal.",
          questions: [
            "Cybersecurity Lead: Which successful sign-ins do you investigate first, and how do you verify whether the MFA-removal caller is real (guarding against AI voice cloning)?",
            "CIO / IT Director: Do you escalate to SEV-2 (High), and which containment steps are pre-authorized right now?",
            "Identity Admins: Which accounts still lack MFA, and can you enforce MFA or block legacy auth without breaking the school day?",
            "Legal / Data Privacy: What do you demand from the registration vendor about account-lookup exposure?"
          ],
          expected: [
            "Escalate to SEV-2 (High) on confirmed successful sign-ins without MFA.",
            "Disable/reset compromised and shared accounts, revoke active sessions/tokens, and require verified out-of-band MFA re-registration.",
            "Enforce Help Desk out-of-band callback verification to a known directory number before any password reset or MFA removal; flag suspicious callers to Cyber Lead.",
            "Contact registration vendor for logs, scope, and immediate rate limiting/protection."
          ],
          cue: "Ask directly: Which containment steps can staff execute without waiting for executive approval, and which require CIO or Superintendent sign-off?"
        },
        {
          id: "s05-3",
          label: "Inject 3 (T+30)",
          clockLabel: "Min 24:00",
          unlockMin: 24,
          title: "Lateral Movement and Privileged Access Attempt",
          roles: ["Cybersecurity Lead", "CIO / IT Director", "Identity / Systems Admins", "Superintendent / Cabinet"],
          situation: "8:10 AM. A compromised facilities coordinator account (in an over-privileged group) signs into an internal admin console from an unfamiliar location. Within minutes, directory and endpoint logs show rapid group, service-account, and share enumeration plus an attempt to add a new credential to a cloud application registration at machine speed.",
          questions: [
            "Cybersecurity Lead: What evidence confirms whether privileged access succeeded, and what logs must be preserved immediately?",
            "CIO / IT Director: Do you escalate to SEV-1 (Critical), and which systems do you isolate first?",
            "Identity / Systems Admins: How fast can you audit recent privilege changes, new credentials, and app registrations and remove unauthorized items after preservation?",
            "Superintendent / Cabinet: If containment requires taking internal systems or portals offline mid-morning, who makes that call and how fast?"
          ],
          expected: [
            "Escalate to SEV-1 (Critical) on suspected privileged or identity-infrastructure compromise.",
            "Disable compromised account, revoke sessions, and preserve IdP, cloud audit, and endpoint logs before irreversible changes.",
            "Audit new credentials, privilege assignments, app registrations, and mailbox rules; hunt for lateral movement toward identity/backup systems.",
            "Move command coordination to out-of-band bridge/phone line."
          ],
          cue: "Reinforce that when agents move in minutes, pre-agreed containment authority, least privilege, and tuned alerts buy back the clock."
        },
        {
          id: "s05-4",
          label: "Inject 4 (T+45)",
          clockLabel: "Min 33:00",
          unlockMin: 33,
          title: "Containment, Vendor & Law Enforcement Escalation, and Comms",
          roles: ["CIO / IT Director", "Cybersecurity Lead", "Legal / Data Privacy", "Communications / PIO", "Superintendent / Cabinet"],
          situation: "8:25 AM. Compromised accounts are disabled, sessions revoked, and the forgotten summer page is offline. The registration vendor confirms automated requests accessed a limited set of account records (count unknown). The family portal is intermittently down, a reporter emails asking if the district was 'hit by an AI hacking tool,' and the cyber insurer hotline requests a timeline and preserved logs.",
          questions: [
            "CIO & Cyber Lead: Which external partners do you contact now (insurer, IR firm, MS-ISAC, CISA, FBI/police, vendors) and what verified facts do you share?",
            "Legal / Data Privacy: What must be preserved and reviewed before any data-exposure statement, and when does breach counsel engage?",
            "Communications / PIO: How do you answer the 'AI hacking tool' media query without speculating on attacker tools or attribution?",
            "Superintendent / Cabinet: How do you brief the Board quickly with verified facts while scope is still confirming?"
          ],
          expected: [
            "Call cyber insurer 24/7 hotline for SEV-1 coverage, panel breach counsel, and panel IR firm.",
            "Report confirmed indicators to MS-ISAC and CISA; consult counsel on FBI / local law enforcement and IC3 reporting.",
            "Request written scope and logs from registration vendor; issue counsel-reviewed holding statement focused on verified service impacts without attributing tools or promising 'no data taken.'"
          ],
          cue: "Remind the room: district communications stick to verified impacts and actions; attribution belongs to investigators and law enforcement."
        },
        {
          id: "s05-5",
          label: "Inject 5 (T+60)",
          clockLabel: "Min 42:00",
          unlockMin: 42,
          title: "Recovery, Hardening, and Lessons for Machine-Speed Attacks",
          roles: ["CIO / IT Director", "Identity Admins", "Cybersecurity Lead", "Systems / Network Admins", "Communications / PIO", "Legal / Data Privacy"],
          situation: "Simulated Day 2. The IR firm confirms compromised accounts and removes an unauthorized credential added to the cloud app registration. No ransomware found. The registration vendor delivers a preliminary affected-record list for Legal review. Leadership asks what changes so the next automated attack is caught and stopped faster.",
          questions: [
            "CIO & Identity Admins: How will you enforce phishing-resistant MFA across all staff/admin accounts, retire shared accounts, and enforce least privilege?",
            "Cybersecurity Lead: Which log correlations and alert rules would have escalated overnight recon to an on-call responder?",
            "Systems / Network Admins: Which exposed services can be retired, restricted to trusted networks, or placed behind authenticated access?",
            "PIO & Legal: What follow-up closes the loop with staff/families, and what notification review remains?"
          ],
          expected: [
            "Enforce phishing-resistant MFA (or number matching interim) for all staff/admins and retire shared accounts (PR.AA).",
            "Maintain external portal inventory, retire forgotten sites, and restrict admin interfaces (ID.AM, PR.PS).",
            "Tune alerts for high-velocity automated patterns with after-hours escalation (DE.CM, DE.AE), document pre-authorized containment (RS.MA), and file AAR for CoSN CCRE evidence."
          ],
          cue: "Ensure pre-authorized containment authority and after-hours alert routing appear as concrete Action Items."
        },
        {
          id: "s05-6",
          label: "Hotwash",
          clockLabel: "Min 50:00",
          unlockMin: 50,
          title: "Blameless Hotwash Debrief (Final 10 Minutes)",
          roles: ["Facilitator", "All Roles"],
          situation: "Capture strengths, machine-speed containment friction points, Help Desk verification gaps, and top 3 30-day actions in the After-Action Notes panel.",
          questions: [
            "How fast would overnight automated recon escalate to someone who can act?",
            "Which staff, shared, or admin accounts still lack MFA today?",
            "Which first-hour containment actions are pre-authorized without waiting on an executive meeting?",
            "How does the Help Desk verify callers before resetting passwords or removing MFA during a lockout surge?"
          ],
          expected: [
            "Capture strengths, gaps, and owned 30-day actions in the notes panel.",
            "Export Markdown or print the After-Action Report before closing."
          ],
          cue: "Schedule a follow-up timed refresher drill to sustain first-hour response muscle memory."
        },
        {
          id: "s05-opt",
          label: "Optional (T+75)",
          clockLabel: "Manual / 90m",
          unlockMin: null,
          title: "Bonus Inject: Neighboring Organization Reports Same Pattern",
          roles: ["CIO / IT Director", "Cybersecurity Lead", "Communications / PIO"],
          situation: "Three days later, a neighboring district and city IT report the same automated recon and login pattern, and MS-ISAC shares agentic framework indicators.",
          questions: [
            "CIO & Cyber Lead: What sanitized indicators and lessons can you share with neighboring districts, city/county IT, and MS-ISAC?",
            "Communications / PIO: If regional news links local agencies to 'AI-driven attacks,' how do you keep district messaging calm and factual?"
          ],
          expected: [
            "Compare shared indicators against district logs, share sanitized IOCs through public-sector channels, and plan a joint regional tabletop."
          ],
          cue: "Unlock manually for 90-minute sessions."
        }
      ]
    }
  };

  /* State */
  var state = {
    scenarioId: "01",
    elapsedSeconds: 0,
    running: false,
    chimeEnabled: false,
    intervalId: null,
    audioCtx: null,
    unlockedIds: {},
    completedIds: {},
    activeInjectId: null,
    notes: null
  };

  /* DOM references */
  var els = {};

  function todayIso() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function defaultNotes() {
    return {
      district: "",
      date: todayIso(),
      facilitator: "",
      scribe: "",
      participants: "",
      strengths: "",
      gaps: "",
      observations: "",
      actions: [
        { item: "", owner: "", targetDate: "" },
        { item: "", owner: "", targetDate: "" },
        { item: "", owner: "", targetDate: "" }
      ]
    };
  }

  function formatMMSS(sec) {
    var clamped = Math.max(0, Math.min(TOTAL_SECONDS, Math.round(sec)));
    var m = Math.floor(clamped / 60);
    var s = clamped % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function announcePolite(msg) {
    if (!els.livePolite) return;
    els.livePolite.textContent = "";
    window.setTimeout(function () {
      els.livePolite.textContent = msg;
    }, 30);
  }

  function announceAssertive(msg) {
    if (!els.liveAssertive) return;
    els.liveAssertive.textContent = "";
    window.setTimeout(function () {
      els.liveAssertive.textContent = msg;
    }, 30);
  }

  /* Web Audio API gentle two-tone milestone chime (zero external audio files) */
  function playChime(isFinal) {
    if (!state.chimeEnabled) return;
    try {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!state.audioCtx) {
        state.audioCtx = new AudioCtor();
      }
      if (state.audioCtx.state === "suspended") {
        state.audioCtx.resume();
      }
      var now = state.audioCtx.currentTime;
      var notes = isFinal ? [587.33, 659.25, 880.0] : [523.25, 659.25];
      for (var i = 0; i < notes.length; i++) {
        var osc = state.audioCtx.createOscillator();
        var gain = state.audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(notes[i], now + i * 0.16);
        gain.gain.setValueAtTime(0.0001, now + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.16 + 0.34);
        osc.connect(gain);
        gain.connect(state.audioCtx.destination);
        osc.start(now + i * 0.16);
        osc.stop(now + i * 0.16 + 0.36);
      }
    } catch (_err) {
      /* Ignore audio restrictions silently */
    }
  }

  /* LocalStorage persistence per scenario */
  function loadScenarioNotes(scenarioId) {
    var fallback = defaultNotes();
    try {
      var raw = window.localStorage.getItem(STORAGE_PREFIX + "notes_" + scenarioId);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallback;
      return {
        district: parsed.district || "",
        date: parsed.date || todayIso(),
        facilitator: parsed.facilitator || "",
        scribe: parsed.scribe || "",
        participants: parsed.participants || "",
        strengths: parsed.strengths || "",
        gaps: parsed.gaps || "",
        observations: parsed.observations || "",
        actions: Array.isArray(parsed.actions) && parsed.actions.length > 0
          ? parsed.actions
          : fallback.actions
      };
    } catch (_err) {
      return fallback;
    }
  }

  function saveScenarioNotes() {
    try {
      window.localStorage.setItem(
        STORAGE_PREFIX + "notes_" + state.scenarioId,
        JSON.stringify(state.notes)
      );
      if (els.saveIndicator) {
        var now = new Date();
        var hh = String(now.getHours()).padStart(2, "0");
        var mm = String(now.getMinutes()).padStart(2, "0");
        var ss = String(now.getSeconds()).padStart(2, "0");
        els.saveIndicator.textContent = "Saved locally (" + hh + ":" + mm + ":" + ss + ")";
      }
    } catch (_err) {
      if (els.saveIndicator) {
        els.saveIndicator.textContent = "Local save unavailable";
      }
    }
    renderPrintSummary();
  }

  function getScenario() {
    return SCENARIOS[state.scenarioId] || SCENARIOS["01"];
  }

  /* Inject unlock & progression logic */
  function initInjectStatesForScenario() {
    var sc = getScenario();
    state.unlockedIds = {};
    state.completedIds = {};
    state.activeInjectId = null;
    for (var i = 0; i < sc.injects.length; i++) {
      var inj = sc.injects[i];
      if (inj.unlockMin === 0) {
        state.unlockedIds[inj.id] = true;
        state.activeInjectId = inj.id;
      }
    }
  }

  function evaluateTimeUnlocks(triggerAlert) {
    var sc = getScenario();
    var newlyUnlocked = [];
    for (var i = 0; i < sc.injects.length; i++) {
      var inj = sc.injects[i];
      if (inj.unlockMin !== null && state.elapsedSeconds >= inj.unlockMin * 60) {
        if (!state.unlockedIds[inj.id]) {
          state.unlockedIds[inj.id] = true;
          newlyUnlocked.push(inj);
        }
      }
    }
    if (newlyUnlocked.length > 0) {
      var latest = newlyUnlocked[newlyUnlocked.length - 1];
      state.activeInjectId = latest.id;
      renderInjects();
      if (triggerAlert) {
        playChime(false);
        announcePolite(latest.label + " unlocked: " + latest.title);
      }
    }
  }

  function getNextLockedInject() {
    var sc = getScenario();
    for (var i = 0; i < sc.injects.length; i++) {
      if (!state.unlockedIds[sc.injects[i].id]) {
        return sc.injects[i];
      }
    }
    return null;
  }

  function jumpToNextInject() {
    var next = getNextLockedInject();
    if (!next) {
      announcePolite("All injects for this scenario are already unlocked.");
      return;
    }
    if (next.unlockMin !== null && state.elapsedSeconds < next.unlockMin * 60) {
      state.elapsedSeconds = next.unlockMin * 60;
    }
    state.unlockedIds[next.id] = true;
    state.activeInjectId = next.id;
    updateTimerDisplay();
    renderInjects();
    playChime(false);
    announcePolite("Jumped to " + next.label + ": " + next.title);

    var cardEl = document.getElementById("inject-card-" + next.id);
    if (cardEl && cardEl.scrollIntoView) {
      var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cardEl.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    }
  }

  function unlockInjectManually(injectId) {
    var sc = getScenario();
    var target = null;
    for (var i = 0; i < sc.injects.length; i++) {
      if (sc.injects[i].id === injectId) {
        target = sc.injects[i];
        break;
      }
    }
    if (!target) return;
    state.unlockedIds[injectId] = true;
    state.activeInjectId = injectId;
    renderInjects();
    playChime(false);
    announcePolite(target.label + " manually unlocked: " + target.title);
  }

  function toggleInjectComplete(injectId) {
    var sc = getScenario();
    var target = null;
    for (var i = 0; i < sc.injects.length; i++) {
      if (sc.injects[i].id === injectId) {
        target = sc.injects[i];
        break;
      }
    }
    if (!target) return;
    var nextState = !state.completedIds[injectId];
    state.completedIds[injectId] = nextState;
    if (nextState) {
      state.unlockedIds[injectId] = true;
    }
    renderInjects();
    announcePolite(
      target.label + (nextState ? " marked complete." : " marked in progress.")
    );
  }

  /* Timer controls */
  function updateTimerDisplay() {
    var remaining = TOTAL_SECONDS - state.elapsedSeconds;
    els.timerRemaining.textContent = formatMMSS(remaining);
    els.timerElapsed.textContent = formatMMSS(state.elapsedSeconds);

    els.timerRemaining.classList.remove("is-warning", "is-finished");
    if (remaining <= 0) {
      els.timerRemaining.classList.add("is-finished");
    } else if (remaining <= 10 * 60) {
      els.timerRemaining.classList.add("is-warning");
    }

    var pct = Math.min(100, Math.max(0, (state.elapsedSeconds / TOTAL_SECONDS) * 100));
    els.timerProgressFill.style.width = pct.toFixed(2) + "%";
    if (els.timerProgressBar) {
      els.timerProgressBar.setAttribute("aria-valuenow", String(Math.round(state.elapsedSeconds / 60)));
    }

    var next = getNextLockedInject();
    if (els.nextMilestoneText) {
      if (next && next.unlockMin !== null) {
        var secsUntil = Math.max(0, next.unlockMin * 60 - state.elapsedSeconds);
        els.nextMilestoneText.textContent = next.label + " in " + formatMMSS(secsUntil);
      } else if (next) {
        els.nextMilestoneText.textContent = next.label + " (manual)";
      } else {
        els.nextMilestoneText.textContent = "All injects unlocked";
      }
    }

    if (els.startPauseBtn) {
      els.startPauseBtn.textContent = state.running ? "Pause Timer" : (state.elapsedSeconds > 0 ? "Resume Timer" : "Start Timer");
      els.startPauseBtn.setAttribute("aria-pressed", state.running ? "true" : "false");
    }
  }

  function tick() {
    if (!state.running) return;
    if (state.elapsedSeconds >= TOTAL_SECONDS) {
      pauseTimer();
      playChime(true);
      announceAssertive("60-minute tabletop timer complete. Wrap up hotwash debrief and export your After-Action Notes.");
      return;
    }
    state.elapsedSeconds += 1;
    evaluateTimeUnlocks(true);
    updateTimerDisplay();
    if (state.elapsedSeconds === TOTAL_SECONDS) {
      pauseTimer();
      playChime(true);
      announceAssertive("60-minute tabletop timer complete. Wrap up hotwash debrief and export your After-Action Notes.");
    }
  }

  function startTimer() {
    if (state.running) return;
    if (state.elapsedSeconds >= TOTAL_SECONDS) {
      state.elapsedSeconds = 0;
    }
    state.running = true;
    state.intervalId = window.setInterval(tick, 1000);
    updateTimerDisplay();
    announcePolite("Tabletop timer started.");
  }

  function pauseTimer() {
    if (!state.running) return;
    state.running = false;
    if (state.intervalId !== null) {
      window.clearInterval(state.intervalId);
      state.intervalId = null;
    }
    updateTimerDisplay();
    announcePolite("Tabletop timer paused at " + formatMMSS(TOTAL_SECONDS - state.elapsedSeconds) + " remaining.");
  }

  function toggleTimer() {
    if (state.running) {
      pauseTimer();
    } else {
      startTimer();
    }
  }

  function resetTimer() {
    pauseTimer();
    state.elapsedSeconds = 0;
    initInjectStatesForScenario();
    updateTimerDisplay();
    renderInjects();
    announcePolite("Timer reset to 60 minutes. Your after-action notes were preserved.");
  }

  function adjustTime(deltaMinutes) {
    /* +1 min gives 1 more minute remaining (decreases elapsed); -1 min advances clock by 1 min */
    var nextElapsed = state.elapsedSeconds - deltaMinutes * 60;
    state.elapsedSeconds = Math.max(0, Math.min(TOTAL_SECONDS, nextElapsed));
    evaluateTimeUnlocks(true);
    updateTimerDisplay();
    announcePolite(
      "Timer adjusted by " + (deltaMinutes > 0 ? "+1 minute" : "-1 minute") +
      ". " + formatMMSS(TOTAL_SECONDS - state.elapsedSeconds) + " remaining."
    );
  }

  function toggleChime() {
    state.chimeEnabled = !state.chimeEnabled;
    els.chimeToggleBtn.setAttribute("aria-pressed", state.chimeEnabled ? "true" : "false");
    els.chimeToggleBtn.textContent = state.chimeEnabled ? "Chime: On" : "Chime: Muted";
    if (state.chimeEnabled) {
      playChime(false);
      announcePolite("Milestone chime enabled.");
    } else {
      announcePolite("Milestone chime muted.");
    }
  }

  /* Render Scenario Meta & Inject Cards */
  function renderScenarioMeta() {
    var sc = getScenario();
    els.scenarioSummary.textContent = sc.summary;
    els.scenarioAudience.textContent = sc.audience;
    els.scenarioDocLink.setAttribute("href", sc.docHref);
    els.scenarioDocLink.textContent = "Open full " + sc.code + " guide";

    var csfHtml = "";
    for (var i = 0; i < sc.csf.length; i++) {
      csfHtml += '<li class="csf-badge">' + escapeHtml(sc.csf[i]) + "</li>";
    }
    els.scenarioCsfList.innerHTML = csfHtml;
  }

  function renderInjects() {
    var sc = getScenario();
    var completedCount = 0;
    var unlockedCount = 0;
    var html = "";

    for (var i = 0; i < sc.injects.length; i++) {
      var inj = sc.injects[i];
      var isUnlocked = Boolean(state.unlockedIds[inj.id]);
      var isComplete = Boolean(state.completedIds[inj.id]);
      var isActive = isUnlocked && !isComplete && state.activeInjectId === inj.id;

      if (isUnlocked) unlockedCount++;
      if (isComplete) completedCount++;

      var cardClass = "inject-card ";
      var statusClass = "inject-status-badge ";
      var statusLabel = "";

      if (isComplete) {
        cardClass += "is-complete";
        statusClass += "inject-status-badge--complete";
        statusLabel = "Complete";
      } else if (isActive) {
        cardClass += "is-active";
        statusClass += "inject-status-badge--active";
        statusLabel = "Active Now";
      } else if (isUnlocked) {
        cardClass += "is-unlocked";
        statusClass += "inject-status-badge--unlocked";
        statusLabel = "Unlocked";
      } else {
        cardClass += "is-locked";
        statusClass += "inject-status-badge--locked";
        statusLabel = inj.unlockMin === null ? "Optional" : "Locked";
      }

      var roleHtml = "";
      for (var r = 0; r < inj.roles.length; r++) {
        roleHtml += '<li class="role-chip">' + escapeHtml(inj.roles[r]) + "</li>";
      }

      var actionBtns = "";
      if (!isUnlocked) {
        actionBtns +=
          '<button type="button" class="console-btn console-btn--light-accent" data-action="unlock" data-inject-id="' +
          escapeHtml(inj.id) +
          '">Unlock now</button>';
      } else {
        actionBtns +=
          '<button type="button" class="console-btn console-btn--complete" aria-pressed="' +
          (isComplete ? "true" : "false") +
          '" data-action="complete" data-inject-id="' +
          escapeHtml(inj.id) +
          '">' +
          (isComplete ? "Completed" : "Mark complete") +
          "</button>";
      }

      html += '<article id="inject-card-' + escapeHtml(inj.id) + '" class="' + cardClass + '">';
      html += '<div class="inject-header">';
      html += '<div class="inject-heading-block">';
      html += '<div class="inject-meta-row">';
      html += '<span class="inject-time-pill">' + escapeHtml(inj.label) + " | " + escapeHtml(inj.clockLabel) + "</span>";
      html += '<span class="' + statusClass + '">' + statusLabel + "</span>";
      html += "</div>";
      html += '<h3 class="inject-title">' + escapeHtml(inj.title) + "</h3>";
      html += "</div>";
      html += '<div class="inject-actions">' + actionBtns + "</div>";
      html += "</div>";
      html += '<ul class="inject-roles" aria-label="Role focus">' + roleHtml + "</ul>";

      if (!isUnlocked) {
        var lockCopy = inj.unlockMin === null
          ? "Optional 90-minute extension inject. Click 'Unlock now' to run it."
          : "Unlocks automatically at " + formatMMSS(inj.unlockMin * 60) + " elapsed, or click 'Unlock now' to advance early.";
        html += '<p class="inject-locked-msg">' + escapeHtml(lockCopy) + "</p>";
      } else {
        html += '<div class="inject-body">';
        html += '<div class="inject-prompt-box">';
        html += '<span class="inject-prompt-label">Situation Prompt (Read Aloud)</span>';
        html += "<p>" + escapeHtml(inj.situation) + "</p>";
        html += "</div>";

        html += '<div class="inject-questions">';
        html += "<h4>Facilitator Questions</h4><ul>";
        for (var q = 0; q < inj.questions.length; q++) {
          html += "<li>" + escapeHtml(inj.questions[q]) + "</li>";
        }
        html += "</ul></div>";

        html += '<details class="inject-details">';
        html += "<summary>Expected actions &amp; facilitator cue</summary>";
        html += '<div class="inject-details-body"><ul>';
        for (var e = 0; e < inj.expected.length; e++) {
          html += "<li>" + escapeHtml(inj.expected[e]) + "</li>";
        }
        html += "</ul>";
        html += '<p class="inject-cue"><strong>Facilitator cue:</strong> ' + escapeHtml(inj.cue) + "</p>";
        html += "</div></details>";
        html += "</div>";
      }

      html += "</article>";
    }

    els.injectList.innerHTML = html;
    if (els.injectCounter) {
      els.injectCounter.textContent = completedCount + " / " + sc.injects.length + " complete (" + unlockedCount + " unlocked)";
    }
    renderPrintSummary();
  }

  /* Render After-Action Notes Form & Action Items */
  function renderNotesForm() {
    var n = state.notes;
    els.metaDistrict.value = n.district;
    els.metaDate.value = n.date;
    els.metaFacilitator.value = n.facilitator;
    els.metaScribe.value = n.scribe;
    els.metaParticipants.value = n.participants;
    els.notesStrengths.value = n.strengths;
    els.notesGaps.value = n.gaps;
    els.notesObservations.value = n.observations;
    renderActionItemRows();
    renderPrintSummary();
  }

  function renderActionItemRows() {
    var actions = state.notes.actions;
    var html = "";
    for (var i = 0; i < actions.length; i++) {
      var a = actions[i];
      var idx = i + 1;
      html += '<div class="action-item-row" data-action-index="' + i + '">';
      html += '<label class="sr-only" for="act-item-' + i + '">Priority action ' + idx + " description</label>";
      html += '<input id="act-item-' + i + '" class="field-input" type="text" data-field="item" data-index="' + i + '" placeholder="Action #' + idx + ' (e.g., Print offline contact roster with insurer 24/7 hotline)" value="' + escapeHtml(a.item) + '">';
      html += '<div class="action-item-subrow">';
      html += '<label class="sr-only" for="act-owner-' + i + '">Action ' + idx + " owner role</label>";
      html += '<input id="act-owner-' + i + '" class="field-input" type="text" data-field="owner" data-index="' + i + '" placeholder="Owner role" value="' + escapeHtml(a.owner) + '">';
      html += '<label class="sr-only" for="act-date-' + i + '">Action ' + idx + " target date</label>";
      html += '<input id="act-date-' + i + '" class="field-input" type="date" data-field="targetDate" data-index="' + i + '" value="' + escapeHtml(a.targetDate) + '">';
      html += '<button type="button" class="console-btn console-btn--danger action-remove-btn" data-remove-index="' + i + '" aria-label="Remove action item ' + idx + '">Remove</button>';
      html += "</div>";
      html += "</div>";
    }
    els.actionItemList.innerHTML = html;
  }

  /* Sync Print-Only AAR view so Print / Save PDF outputs clean structured report */
  function renderPrintSummary() {
    if (!els.printAarHeader) return;
    var sc = getScenario();
    var n = state.notes;
    var completedLabels = [];
    for (var i = 0; i < sc.injects.length; i++) {
      var inj = sc.injects[i];
      if (state.completedIds[inj.id]) {
        completedLabels.push(inj.label + " (Complete)");
      } else if (state.unlockedIds[inj.id]) {
        completedLabels.push(inj.label + " (Unlocked)");
      }
    }

    els.printAarHeader.innerHTML =
      '<div class="print-aar-kicker">K-12 Cybersecurity Tabletop Exercise | After-Action Notes Report</div>' +
      '<h2 class="print-aar-title">' + escapeHtml(sc.code + ": " + sc.title) + "</h2>" +
      '<table class="print-meta-table"><tbody>' +
      "<tr><th>District</th><td>" + escapeHtml(n.district || "[District name]") + "</td><th>Exercise Date</th><td>" + escapeHtml(n.date || todayIso()) + "</td></tr>" +
      "<tr><th>Facilitator</th><td>" + escapeHtml(n.facilitator || "[Facilitator]") + "</td><th>Note Taker (Scribe)</th><td>" + escapeHtml(n.scribe || "[Scribe]") + "</td></tr>" +
      "<tr><th>Participating Roles</th><td colspan=\"3\">" + escapeHtml(n.participants || sc.audience) + "</td></tr>" +
      "<tr><th>NIST CSF 2.0 Focus</th><td>" + escapeHtml(sc.csf.join(", ")) + "</td><th>Injects Covered</th><td>" + escapeHtml(completedLabels.join("; ") || "None recorded") + "</td></tr>" +
      "</tbody></table>";

    if (els.printNotesStrengths) {
      els.printNotesStrengths.textContent = n.strengths.trim() || "(No strengths recorded yet.)";
    }
    if (els.printNotesGaps) {
      els.printNotesGaps.textContent = n.gaps.trim() || "(No gaps or friction points recorded yet.)";
    }
    if (els.printNotesObservations) {
      els.printNotesObservations.textContent = n.observations.trim() || "(No facilitator observations recorded yet.)";
    }
    if (els.printActionsBody) {
      var rows = "";
      var hasAny = false;
      for (var j = 0; j < n.actions.length; j++) {
        var act = n.actions[j];
        if (act.item.trim() || act.owner.trim() || act.targetDate.trim()) {
          hasAny = true;
          rows +=
            "<tr><td>IP-" + String(j + 1).padStart(2, "0") + "</td>" +
            "<td>" + escapeHtml(act.item || "-") + "</td>" +
            "<td>" + escapeHtml(act.owner || "-") + "</td>" +
            "<td>" + escapeHtml(act.targetDate || "-") + "</td></tr>";
        }
      }
      if (!hasAny) {
        rows = '<tr><td colspan="4">(No priority action items recorded yet.)</td></tr>';
      }
      els.printActionsBody.innerHTML = rows;
    }
  }

  /* Export Markdown (.md) */
  function buildMarkdownExport() {
    var sc = getScenario();
    var n = state.notes;
    var lines = [];

    lines.push("# After-Action Notes: " + sc.code + " - " + sc.title);
    lines.push("");
    lines.push("Generated from the **60-Minute Tabletop Facilitator Console** (Cybersecurity Tabletop and Incident Response Kit).");
    lines.push("");
    lines.push("## Exercise Metadata");
    lines.push("");
    lines.push("| Field | Entry |");
    lines.push("| :--- | :--- |");
    lines.push("| **District** | " + (n.district.trim() || "[District name]") + " |");
    lines.push("| **Scenario** | " + sc.code + ": " + sc.title + " |");
    lines.push("| **Date** | " + (n.date.trim() || todayIso()) + " |");
    lines.push("| **Facilitator** | " + (n.facilitator.trim() || "[Facilitator]") + " |");
    lines.push("| **Note Taker (Scribe)** | " + (n.scribe.trim() || "[Scribe]") + " |");
    lines.push("| **Participating Roles** | " + (n.participants.trim() || sc.audience) + " |");
    lines.push("| **NIST CSF 2.0 Focus** | " + sc.csf.join(", ") + " |");
    lines.push("| **Elapsed Clock** | " + formatMMSS(state.elapsedSeconds) + " / 60:00 |");
    lines.push("");
    lines.push("## Inject Timeline Status");
    lines.push("");
    lines.push("| Inject | Clock Marker | Title | Status |");
    lines.push("| :--- | :--- | :--- | :--- |");
    for (var i = 0; i < sc.injects.length; i++) {
      var inj = sc.injects[i];
      var st = state.completedIds[inj.id]
        ? "Completed"
        : (state.unlockedIds[inj.id] ? "Unlocked (In Progress)" : "Not Run");
      lines.push("| " + inj.label + " | " + inj.clockLabel + " | " + inj.title + " | " + st + " |");
    }
    lines.push("");
    lines.push("## Strengths (What Worked Well)");
    lines.push("");
    lines.push(n.strengths.trim() || "- [Record strengths observed during the exercise]");
    lines.push("");
    lines.push("## Gaps and Friction Points");
    lines.push("");
    lines.push(n.gaps.trim() || "- [Record handoff, contact, authority, or technical gaps observed]");
    lines.push("");
    lines.push("## Priority Action Items (30 / 60 / 90 Day Plan)");
    lines.push("");
    lines.push("| Action ID | Corrective Action | Owner Role | Target Date |");
    lines.push("| :--- | :--- | :--- | :--- |");
    var anyAction = false;
    for (var j = 0; j < n.actions.length; j++) {
      var act = n.actions[j];
      if (act.item.trim() || act.owner.trim() || act.targetDate.trim()) {
        anyAction = true;
        lines.push(
          "| IP-" + String(j + 1).padStart(2, "0") + " | " +
          (act.item.trim().replace(/\|/g, "/") || "-") + " | " +
          (act.owner.trim().replace(/\|/g, "/") || "-") + " | " +
          (act.targetDate.trim() || "-") + " |"
        );
      }
    }
    if (!anyAction) {
      lines.push("| IP-01 | [Add priority corrective action] | [Owner role] | [YYYY-MM-DD] |");
    }
    lines.push("");
    lines.push("## Facilitator Observations and Parking Lot");
    lines.push("");
    lines.push(n.observations.trim() || "- [Record side questions, policy items for legal review, and follow-up reminders]");
    lines.push("");
    lines.push("---");
    lines.push("*Blameless reporting reminder: Frame findings around plans, processes, training, and tooling, never personal blame (NIST SP 800-84; UK NCSC). Transfer priority items into `templates/after-action-report.md` within 10 business days to archive as CoSN CCRE Cybersecurity Rubric evidence.*");
    lines.push("");
    return lines.join("\n");
  }

  function exportMarkdownFile() {
    var content = buildMarkdownExport();
    var sc = getScenario();
    var datePart = (state.notes.date || todayIso()).replace(/[^0-9-]/g, "");
    var filename = "tabletop-after-action-scenario-" + sc.id + "-" + datePart + ".md";
    var blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 500);
    announcePolite("Exported Markdown file " + filename + ".");
  }

  /* Switch scenario cleanly */
  function selectScenario(scenarioId) {
    if (!SCENARIOS[scenarioId]) return;
    pauseTimer();
    state.scenarioId = scenarioId;
    state.elapsedSeconds = 0;
    try {
      window.localStorage.setItem(ACTIVE_SCENARIO_KEY, scenarioId);
    } catch (_err) {
      /* ignore */
    }
    state.notes = loadScenarioNotes(scenarioId);
    initInjectStatesForScenario();
    renderScenarioMeta();
    updateTimerDisplay();
    renderInjects();
    renderNotesForm();
    if (els.saveIndicator) {
      els.saveIndicator.textContent = "Loaded saved notes";
    }
    announcePolite("Loaded " + getScenario().code + ": " + getScenario().title + ".");
  }

  function isEditableTarget(el) {
    if (!el) return false;
    var tag = el.tagName ? el.tagName.toLowerCase() : "";
    return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
  }

  function bindEvents() {
    els.scenarioSelect.addEventListener("change", function () {
      selectScenario(els.scenarioSelect.value);
    });

    els.startPauseBtn.addEventListener("click", toggleTimer);
    els.resetBtn.addEventListener("click", resetTimer);
    els.minusOneBtn.addEventListener("click", function () { adjustTime(-1); });
    els.plusOneBtn.addEventListener("click", function () { adjustTime(1); });
    els.nextInjectBtn.addEventListener("click", jumpToNextInject);
    els.chimeToggleBtn.addEventListener("click", toggleChime);

    els.injectList.addEventListener("click", function (event) {
      var btn = event.target && event.target.closest ? event.target.closest("button[data-action]") : null;
      if (!btn) return;
      var action = btn.getAttribute("data-action");
      var injId = btn.getAttribute("data-inject-id");
      if (action === "unlock") {
        unlockInjectManually(injId);
      } else if (action === "complete") {
        toggleInjectComplete(injId);
      }
    });

    var noteBindings = [
      { el: els.metaDistrict, key: "district" },
      { el: els.metaDate, key: "date" },
      { el: els.metaFacilitator, key: "facilitator" },
      { el: els.metaScribe, key: "scribe" },
      { el: els.metaParticipants, key: "participants" },
      { el: els.notesStrengths, key: "strengths" },
      { el: els.notesGaps, key: "gaps" },
      { el: els.notesObservations, key: "observations" }
    ];

    for (var i = 0; i < noteBindings.length; i++) {
      (function (binding) {
        binding.el.addEventListener("input", function () {
          state.notes[binding.key] = binding.el.value;
          saveScenarioNotes();
        });
      })(noteBindings[i]);
    }

    els.actionItemList.addEventListener("input", function (event) {
      var target = event.target;
      if (!target || !target.hasAttribute("data-field")) return;
      var idx = parseInt(target.getAttribute("data-index"), 10);
      var field = target.getAttribute("data-field");
      if (state.notes.actions[idx]) {
        state.notes.actions[idx][field] = target.value;
        saveScenarioNotes();
      }
    });

    els.actionItemList.addEventListener("click", function (event) {
      var btn = event.target && event.target.closest ? event.target.closest("button[data-remove-index]") : null;
      if (!btn) return;
      var idx = parseInt(btn.getAttribute("data-remove-index"), 10);
      if (state.notes.actions.length <= 1) {
        state.notes.actions[0] = { item: "", owner: "", targetDate: "" };
      } else {
        state.notes.actions.splice(idx, 1);
      }
      renderActionItemRows();
      saveScenarioNotes();
      announcePolite("Removed action item row.");
    });

    els.addActionItemBtn.addEventListener("click", function () {
      state.notes.actions.push({ item: "", owner: "", targetDate: "" });
      renderActionItemRows();
      saveScenarioNotes();
      var newIdx = state.notes.actions.length - 1;
      var inputEl = document.getElementById("act-item-" + newIdx);
      if (inputEl) inputEl.focus();
    });

    els.printBtn.addEventListener("click", function () {
      renderPrintSummary();
      window.print();
    });

    els.exportMdBtn.addEventListener("click", exportMarkdownFile);

    els.clearNotesBtn.addEventListener("click", function () {
      var sc = getScenario();
      var ok = window.confirm("Clear all saved After-Action Notes for " + sc.code + " (" + sc.title + ")? This cannot be undone.");
      if (!ok) return;
      state.notes = defaultNotes();
      renderNotesForm();
      saveScenarioNotes();
      announcePolite("Cleared after-action notes for " + sc.code + ".");
    });

    /* Keyboard shortcuts: Space = Start/Pause, N = Next Inject (outside form controls) */
    document.addEventListener("keydown", function (event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
      if (event.code === "Space" || event.key === " ") {
        if (tag === "button" || tag === "a" || tag === "summary") return;
        event.preventDefault();
        toggleTimer();
      } else if (event.key === "n" || event.key === "N") {
        event.preventDefault();
        jumpToNextInject();
      }
    });
  }

  function init() {
    els.scenarioSelect = document.getElementById("scenario-select");
    if (!els.scenarioSelect) return;

    els.scenarioSummary = document.getElementById("scenario-summary");
    els.scenarioAudience = document.getElementById("scenario-audience");
    els.scenarioCsfList = document.getElementById("scenario-csf-list");
    els.scenarioDocLink = document.getElementById("scenario-doc-link");

    els.timerRemaining = document.getElementById("timer-remaining");
    els.timerElapsed = document.getElementById("timer-elapsed");
    els.nextMilestoneText = document.getElementById("next-milestone-text");
    els.timerProgressFill = document.getElementById("timer-progress-fill");
    els.timerProgressBar = document.getElementById("timer-progress-bar");

    els.startPauseBtn = document.getElementById("timer-start-pause");
    els.resetBtn = document.getElementById("timer-reset");
    els.minusOneBtn = document.getElementById("timer-minus-1");
    els.plusOneBtn = document.getElementById("timer-plus-1");
    els.nextInjectBtn = document.getElementById("timer-next-inject");
    els.chimeToggleBtn = document.getElementById("timer-chime-toggle");

    els.injectList = document.getElementById("inject-list");
    els.injectCounter = document.getElementById("inject-counter");

    els.saveIndicator = document.getElementById("notes-save-indicator");
    els.metaDistrict = document.getElementById("aar-district");
    els.metaDate = document.getElementById("aar-date");
    els.metaFacilitator = document.getElementById("aar-facilitator");
    els.metaScribe = document.getElementById("aar-scribe");
    els.metaParticipants = document.getElementById("aar-participants");
    els.notesStrengths = document.getElementById("aar-strengths");
    els.notesGaps = document.getElementById("aar-gaps");
    els.notesObservations = document.getElementById("aar-observations");
    els.actionItemList = document.getElementById("action-item-list");
    els.addActionItemBtn = document.getElementById("add-action-item-btn");
    els.printBtn = document.getElementById("print-aar-btn");
    els.exportMdBtn = document.getElementById("export-md-btn");
    els.clearNotesBtn = document.getElementById("clear-notes-btn");

    els.printAarHeader = document.getElementById("print-aar-header");
    els.printNotesStrengths = document.getElementById("print-notes-strengths");
    els.printNotesGaps = document.getElementById("print-notes-gaps");
    els.printNotesObservations = document.getElementById("print-notes-observations");
    els.printActionsBody = document.getElementById("print-actions-body");

    els.livePolite = document.getElementById("console-live-polite");
    els.liveAssertive = document.getElementById("console-live-assertive");

    /* Support ?scenario=01..05 URL param or saved selection */
    var initialId = "01";
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("scenario");
      if (q && SCENARIOS[q]) {
        initialId = q;
      } else {
        var saved = window.localStorage.getItem(ACTIVE_SCENARIO_KEY);
        if (saved && SCENARIOS[saved]) initialId = saved;
      }
    } catch (_err) {
      /* ignore */
    }

    els.scenarioSelect.value = initialId;
    bindEvents();
    selectScenario(initialId);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
