# Site Build and Verification Tools

These scripts generate the static HTML site and the print-ready one-pagers from Markdown sources.

## Commands

Run from the repository root:

```bash
cd tools && npm install && cd ..
node tools/build-site.mjs
node tools/render-printables.mjs
node tools/check-site.mjs
```

## Scripts

- `tools/build-site.mjs`: Builds the three print-ready HTML one-pagers in `printables/` and converts every Markdown file into a sibling HTML page with navigation, breadcrumbs, callouts, accessible tables, and Mermaid diagrams.
- `tools/render-printables.mjs`: Uses headless Microsoft Edge to export US Letter PDFs and PNG previews for every file in `printables/*.html`.
- `tools/check-site.mjs`: Verifies Markdown-to-HTML parity, all five scenarios, printable PDF and PNG outputs, relative links, navigation and breadcrumbs, Mermaid diagrams, and content hygiene rules.
