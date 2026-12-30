# Contributing

Contributions from K-12 technology directors, cybersecurity practitioners, school superintendents, communications leads, legal and privacy officers, emergency managers, and public-sector exercise partners are welcome.

## How to Suggest Changes

- **Small fixes:** Open a pull request for broken external links, typos, clearer checklists, or accessibility improvements.
- **Scenario improvements:** Suggest clearer injects, stronger role prompts, or additional K-12 operational considerations (such as transportation, nutrition, testing windows, or building safety systems) that apply broadly across school districts.
- **District adaptations:** Keep real district names, staff contact numbers, insurance policy details, network diagrams, and local vendor names in your own private local copy. Share back only improvements that work cleanly for any school district.

## Style and Accuracy Rules

Follow these rules in every file:

1. **Never invent standards claims, control IDs, statutes, quotes, dates, or URLs.** Every citation to NIST, CoSN CCRE, CISA, K12 SIX, MS-ISAC, or law enforcement resources must be verified against official sources in [docs/sources.md](docs/sources.md).
2. **Stay district-neutral and vendor-neutral.** Never include real school district names, city or county names, state agency names, military unit names, staff names, machine hostnames, IP addresses, or commercial security product endorsements. Use `[District name]` style placeholders.
3. **Label local operational defaults clearly.** Recommendations not mandated by law or standards (such as severity escalation windows or default meeting cadences) should be labeled **Kit default (set locally)**.
4. **Keep it calm, clear, and actionable.** Write for busy district leaders who may be reading a checklist during a stressful first hour or facilitating a 60-minute tabletop.
5. **No em dashes or en dashes.** Do not use em dash (`U+2014`) or en dash (`U+2013`) characters anywhere. Use commas, colons, parentheses, hyphens, or "to" for ranges.
6. **Accessible by default.** Include clear column headers in tables, descriptive `alt` text on images, and plain-text diagram descriptions immediately below every Mermaid diagram.
7. **Run verification before opening a pull request:** Run `node tools/build-site.mjs`, `node tools/render-printables.mjs`, and `node tools/check-site.mjs` and confirm `ALL CHECKS PASSED.`

## Google Docs and Google Sheets Copies

Template pages include a "Make a Google Docs copy" button. Each button opens the matching native Google Doc in the shared Google Drive folder [K-12 Toolkits Editable Templates](https://drive.google.com/drive/folders/1jZ1i-xzju28hl9Fc5HghKKdTjDM1gt_P), where a visitor can save a personal copy. The "Make a Google Sheets copy" links sit next to the Excel download links for the spreadsheet trackers on the Start Here page.

The mapping from each template to its Drive file ID lives in `data/google-drive-copies.json`, and `tools/build-site.mjs` reads it when it builds the pages.

Keep the Drive copies in sync: whenever a template changes, update the matching Google Doc or Google Sheet in that folder (for example, upload the rebuilt Word or Excel file and replace the contents, keeping the same file so its ID and link stay the same). If a Drive file is replaced with a new ID, update `data/google-drive-copies.json` and rebuild the site with `node tools/build-site.mjs`.

Coding agents should follow the same rule in AGENTS.md. `tools/build_downloads.py` warns when a downloadable template has no Drive ID mapped.

If a change alters the steps, buttons, page layout, or wording shown in the walkthrough video, flag that the walkthrough video needs a refresh. The refreshed video must be approved before it replaces the published one.

## License Agreement

By submitting a contribution to this repository, you agree that written content is licensed under CC BY 4.0 (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)) and code, scripts, stylesheets, and HTML templates are licensed under the MIT License (see [LICENSE](LICENSE)).
