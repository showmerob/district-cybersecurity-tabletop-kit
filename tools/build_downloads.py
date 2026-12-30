#!/usr/bin/env python3
"""
Build editable Word (.docx), PDF, Excel (.xlsx), Starter Word ZIP, and AI Prompt Bundle ZIP
files for the Cybersecurity Tabletop and Incident Response Kit.

Run from the repository root:
  uv run --with python-docx --with openpyxl python3 tools/build_downloads.py
"""

from __future__ import annotations

import csv
import html
import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parent.parent
DOWNLOADS_DIR = ROOT / "downloads"
WORD_DIR = DOWNLOADS_DIR / "word"
PDF_DIR = DOWNLOADS_DIR / "pdf"
EXCEL_DIR = DOWNLOADS_DIR / "excel"

REPO_SLUG = "district-cybersecurity-tabletop-kit"
KIT_TITLE = "Cybersecurity Tabletop and Incident Response Kit"
EDGE_BIN = "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"

CORE_TEMPLATES = [
    {
        "src": "docs/incident-response-playbook.md",
        "slug": "incident-response-playbook",
        "title": "Incident Response Playbook",
    },
    {
        "src": "docs/role-cards.md",
        "slug": "role-cards",
        "title": "Incident Response Role Cards",
    },
    {
        "src": "docs/multi-agency-coordination.md",
        "slug": "multi-agency-coordination",
        "title": "Multi-Agency Coordination Guide",
    },
    {
        "src": "templates/after-action-report.md",
        "slug": "after-action-report",
        "title": "After-Action Report and Improvement Plan",
    },
    {
        "src": "templates/comms-templates.md",
        "slug": "comms-templates",
        "title": "Incident Communications Templates",
    },
    {
        "src": "templates/emergency-patch-preauthorization.md",
        "slug": "emergency-patch-preauthorization",
        "title": "Emergency Security Patching Pre-Authorization Template",
    },
]

SAMPLE_DOCS = [
    {
        "src": "docs/sample-after-action-report.md",
        "slug": "sample-after-action-report",
        "title": "Completed Sample: After-Action Report (Oak Ridge Public Schools)",
    },
]

CSV_FILES = [
    ("templates/contact-roster.csv", "contact-roster", "Contact Roster"),
    ("templates/incident-log.csv", "incident-log", "Incident Log"),
    ("templates/pre-tabletop-gap-log.csv", "pre-tabletop-gap-log", "Pre-Tabletop Gap Log"),
    ("templates/tabletop-readiness-checklist.csv", "tabletop-readiness-checklist", "Tabletop Readiness Checklist"),
]

# Friendly plain-language placeholder replacements (exact matches first)
PLACEHOLDER_REPLACEMENTS = [
    ("{{DISTRICT_NAME}}", "[Your district name]"),
    ("{{DISTRICT_SHORT}}", "[Short district name]"),
    ("{{SCHOOL_YEAR}}", "[School year]"),
    ("{{EFFECTIVE_DATE}}", "[Effective date]"),
    ("{{REVIEW_DATE}}", "[Annual review date]"),
    ("{{CONTACT_EMAIL}}", "[Contact email]"),
    ("{{PRIVACY_EMAIL}}", "[Privacy contact email]"),
    ("{{STATE_NAME}}", "[State name]"),
    ("{{SUPERINTENDENT_NAME}}", "[Superintendent name]"),
    ("[District name]", "[Your district name]"),
    ("[Out-of-band bridge / phone line]", "[Your backup phone bridge or text group]"),
    ("[Cyber insurer 24/7 hotline]", "[Your cyber insurance 24/7 hotline and policy number]"),
    ("[IT help desk / reporting channel]", "[Your IT help desk phone or reporting link]"),
    ("[Public status URL]", "[Your public status web page]"),
    ("[District readiness archive location]", "[Your district readiness folder or offline binder]"),
    ("[District IT Security / Change Management Policy & Incident Response Playbook]", "[Your district IT security policy and playbook name]"),
    ("[Name, Title, Out-of-Band Cell / Backup Contact]", "[Full name, title, cell phone, and backup email]"),
    ("[Name, Title]", "[Full name and job title]"),
    ("[Cell # / Backup Email]", "[Cell phone number and backup email]"),
    ("[CIO / IT Director name]", "[Your CIO or IT Director name]"),
    ("[Designated backup name]", "[Your designated backup name]"),
    ("[Superintendent name or CIO / IT Director name]", "[Superintendent or IT Director name]"),
    ("[Communications / PIO name and contact]", "[Your Communications Lead name and contact]"),
    ("[Communications / PIO name]", "[Your Communications Lead name]"),
    ("[PIO phone or email]", "[Your Communications Office phone or email]"),
    ("[Privacy / Family support email or phone]", "[Your district privacy or family support contact]"),
    ("[School name]", "[Your school name]"),
    ("[Vendor name]", "[Affected vendor name]"),
    ("[YYYY-MM-DD, e.g., 2026-11-12, 90 minutes]", "[Exercise date and duration, e.g., 2026-11-12, 90 minutes]"),
    ("[YYYY-MM-DD, Scenario #]", "[Next exercise date and scenario number]"),
    ("[YYYY-MM-DD HH:MM TZ]", "[Date, time, and time zone]"),
    ("[YYYY-MM-DD HH:MM]", "[Date and time]"),
    ("[YYYY-MM-DD]", "[Date: YYYY-MM-DD]"),
]

# Colors (Deep Navy + Cyan Teal + Signal Orange palette)
HEX_NAVY = "0B1F3A"
HEX_SECONDARY = "13325B"
HEX_TEAL = "0E7490"
HEX_ALERT = "C2410C"
HEX_ALERT_DARK = "9A3412"
HEX_TEXT = "0F172A"
HEX_MUTED = "475569"
HEX_BORDER = "CBD5E1"
HEX_TINT_NAVY = "EDF2F8"
HEX_TINT_TEAL = "ECFEFF"
HEX_TINT_ALERT = "FFF7ED"
HEX_ROW_ALT = "F8FAFC"

RGB_NAVY = RGBColor(0x0B, 0x1F, 0x3A)
RGB_SECONDARY = RGBColor(0x13, 0x32, 0x5B)
RGB_TEAL = RGBColor(0x0E, 0x74, 0x90)
RGB_ALERT_DARK = RGBColor(0x9A, 0x34, 0x12)
RGB_TEXT = RGBColor(0x0F, 0x17, 0x2A)
RGB_MUTED = RGBColor(0x47, 0x55, 0x69)
RGB_WHITE = RGBColor(0xFF, 0xFF, 0xFF)


def sanitize_dashes(text: str) -> str:
    """Guarantee zero em dashes (U+2014) or en dashes (U+2013)."""
    return text.replace("\u2014", " - ").replace("\u2013", "-")


def friendly_placeholders(text: str) -> str:
    """Convert technical or shorthand placeholders into plain-language blanks."""
    out = sanitize_dashes(text)
    # Strip backticks around bracketed placeholders like `[District name]`
    out = re.sub(r"`(\[[^\]]+\])`", r"\1", out)
    # Strip backticks around {{TOKEN}} placeholders
    out = re.sub(r"`(\{\{[A-Z0-9_]+\}\})`", r"\1", out)
    for old, new in PLACEHOLDER_REPLACEMENTS:
        out = out.replace(old, new)
    # Convert any remaining {{SOME_TOKEN}} into [Some token]
    def _token_repl(match: re.Match[str]) -> str:
        raw = match.group(1).lower().replace("_", " ").strip()
        return f"[Your {raw}]"

    out = re.sub(r"\{\{([A-Z0-9_]+)\}\}", _token_repl, out)
    # Normalize checkbox-style blank placeholders in signature lines
    out = out.replace("`____ / ____ / ______`", "____ / ____ / ______")
    return out


def strip_markdown_links_for_docx(text: str) -> str:
    """Keep readable link text; retain external https URLs in parentheses and omit internal .md/.html/.pdf paths."""
    def _repl(match: re.Match[str]) -> str:
        label = match.group(1)
        url = match.group(2).strip()
        if url.startswith("http://") or url.startswith("https://"):
            if label.lower().replace("https://", "").replace("www.", "").strip("/") == url.lower().replace("https://", "").replace("www.", "").strip("/"):
                return label
            return f"{label} ({url})"
        return label

    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", _repl, text)


def parse_markdown_blocks(md_text: str) -> list[dict]:
    """Parse Markdown into structured blocks suitable for Word and clean print HTML."""
    text = friendly_placeholders(md_text)
    lines = text.splitlines()
    blocks: list[dict] = []
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        # Horizontal rule
        if re.match(r"^[-*_]{3,}$", stripped):
            blocks.append({"type": "hr"})
            i += 1
            continue

        # Fenced code block (handle mermaid specially)
        if stripped.startswith("```"):
            lang = stripped[3:].strip().lower()
            code_lines = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            if i < n:
                i += 1
            if lang == "mermaid":
                # Skip raw Mermaid syntax; the following Diagram description paragraph will be styled as a summary box
                continue
            blocks.append({"type": "code", "lang": lang, "text": "\n".join(code_lines)})
            continue

        # Headings
        h_match = re.match(r"^(#{1,4})\s+(.+)$", stripped)
        if h_match:
            level = len(h_match.group(1))
            blocks.append({"type": "heading", "level": level, "text": h_match.group(2).strip()})
            i += 1
            continue

        # Blockquote / callout
        if stripped.startswith(">"):
            q_lines = []
            while i < n and lines[i].strip().startswith(">"):
                q_line = re.sub(r"^>\s?", "", lines[i].strip())
                q_lines.append(q_line)
                i += 1
            # Group into paragraphs split by empty lines inside blockquote
            q_paras = []
            cur: list[str] = []
            for ql in q_lines:
                if ql == "":
                    if cur:
                        q_paras.append(" ".join(cur))
                        cur = []
                elif ql.startswith("- "):
                    if cur:
                        q_paras.append(" ".join(cur))
                        cur = []
                    q_paras.append(ql)
                else:
                    cur.append(ql)
            if cur:
                q_paras.append(" ".join(cur))
            joined = " ".join(q_paras)
            tone = "note"
            if re.search(r"not legal advice|warning|caution|important|critical|ransom|security warning|do not adopt", joined, re.I):
                tone = "warning"
            elif re.search(r"completed sample", joined, re.I):
                tone = "sample"
            blocks.append({"type": "blockquote", "tone": tone, "paragraphs": q_paras})
            continue

        # Markdown table
        if stripped.startswith("|") and i + 1 < n and re.match(r"^\|[\s:\-|]+\|$", lines[i + 1].strip()):
            header_cells = [c.strip() for c in stripped.strip("|").split("|")]
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                row_cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                while len(row_cells) < len(header_cells):
                    row_cells.append("")
                rows.append(row_cells[: len(header_cells)])
                i += 1
            blocks.append({"type": "table", "headers": header_cells, "rows": rows})
            continue

        # Unordered or task list
        if re.match(r"^[-*]\s+", stripped):
            items = []
            while i < n:
                s = lines[i].strip()
                if not s:
                    break
                m_task = re.match(r"^[-*]\s+\[([ xX])\]\s+(.+)$", s)
                m_bul = re.match(r"^[-*]\s+(.+)$", s)
                if m_task:
                    items.append({"checked": m_task.group(1).lower() == "x", "task": True, "text": m_task.group(2).strip()})
                    i += 1
                elif m_bul:
                    items.append({"task": False, "text": m_bul.group(1).strip()})
                    i += 1
                elif lines[i].startswith("  ") and items:
                    # Sub-bullet or continuation
                    sub_match = re.match(r"^\s+[-*]\s+(.+)$", lines[i])
                    if sub_match:
                        items.append({"task": False, "sub": True, "text": sub_match.group(1).strip()})
                    else:
                        items[-1]["text"] += " " + s
                    i += 1
                else:
                    break
            blocks.append({"type": "ul", "items": items})
            continue

        # Ordered list
        if re.match(r"^\d+\.\s+", stripped):
            items = []
            while i < n:
                s = lines[i].strip()
                if not s:
                    break
                m_ord = re.match(r"^(\d+)\.\s+(.+)$", s)
                if m_ord:
                    items.append({"num": m_ord.group(1), "text": m_ord.group(2).strip(), "sub": False})
                    i += 1
                elif lines[i].startswith("  ") and items:
                    sub_match = re.match(r"^\s+[-*]\s+(.+)$", lines[i])
                    if sub_match:
                        items.append({"num": "", "text": sub_match.group(1).strip(), "sub": True})
                    else:
                        items[-1]["text"] += " " + s
                    i += 1
                else:
                    break
            blocks.append({"type": "ol", "items": items})
            continue

        # Paragraph (including Diagram description callouts)
        p_lines = [stripped]
        i += 1
        while i < n:
            nxt = lines[i].strip()
            if (
                not nxt
                or nxt.startswith("#")
                or nxt.startswith(">")
                or nxt.startswith("```")
                or nxt.startswith("|")
                or re.match(r"^[-*]\s+", nxt)
                or re.match(r"^\d+\.\s+", nxt)
                or re.match(r"^[-*_]{3,}$", nxt)
            ):
                break
            p_lines.append(nxt)
            i += 1
        para_text = " ".join(p_lines)
        if re.match(r"^\*Diagram description:", para_text, re.I):
            clean_desc = para_text.strip("*")
            blocks.append({"type": "diagram_note", "text": clean_desc})
        else:
            blocks.append({"type": "paragraph", "text": para_text})

    return blocks


# =============================================================================
# WORD (.docx) BUILDER
# =============================================================================

def set_cell_shading(cell, fill_hex: str) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)


def set_cell_margins(cell, top=80, bottom=80, left=110, right=110) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_cell_borders(cell, top=None, bottom=None, left=None, right=None) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = OxmlElement("w:tcBorders")
    for edge, spec in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        if spec is None:
            continue
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), spec.get("val", "single"))
        el.set(qn("w:sz"), str(spec.get("sz", 4)))
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), spec.get("color", HEX_BORDER))
        tcBorders.append(el)
    tcPr.append(tcBorders)


def set_table_borders(table, color=HEX_BORDER, sz=4) -> None:
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:right w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideH w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideV w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f"</w:tblBorders>"
    )
    tblPr.append(borders)


def set_row_cant_split(row) -> None:
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))


def set_row_header(row) -> None:
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))


def add_bottom_border_to_paragraph(paragraph, color_hex: str, sz: int = 8) -> None:
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}>'
        f'<w:bottom w:val="single" w:sz="{sz}" w:space="4" w:color="{color_hex}"/>'
        f"</w:pBdr>"
    )
    pPr.append(pBdr)


def apply_run_shading(run, fill_hex: str) -> None:
    rPr = run._r.get_or_add_rPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="{fill_hex}"/>')
    rPr.append(shd)


def add_page_number_field(run) -> None:
    fldChar1 = parse_xml(r'<w:fldChar %s w:fldCharType="begin"/>' % nsdecls("w"))
    instrText = parse_xml(r'<w:instrText %s xml:space="preserve"> PAGE </w:instrText>' % nsdecls("w"))
    fldChar2 = parse_xml(r'<w:fldChar %s w:fldCharType="separate"/>' % nsdecls("w"))
    fldChar3 = parse_xml(r'<w:fldChar %s w:fldCharType="end"/>' % nsdecls("w"))
    run._r.append(fldChar1)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)


def add_formatted_runs(
    paragraph,
    text: str,
    base_size: float = 10.0,
    base_color: RGBColor = RGB_TEXT,
    base_bold: bool = False,
    base_italic: bool = False,
    highlight_blanks: bool = True,
) -> None:
    """Render inline bold, italic, code, and plain-language [Your ...] blanks into a Word paragraph."""
    cleaned = strip_markdown_links_for_docx(text)
    # Tokenize inline markdown: **bold**, *italic*, `code`, or [Placeholder]
    token_re = re.compile(
        r"(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\[\]]{2,}\])"
    )
    pos = 0
    for m in token_re.finditer(cleaned):
        if m.start() > pos:
            r = paragraph.add_run(cleaned[pos : m.start()])
            r.font.name = "Calibri"
            r.font.size = Pt(base_size)
            r.font.color.rgb = base_color
            r.bold = base_bold
            r.italic = base_italic

        tok = m.group(0)
        if tok.startswith("**") and tok.endswith("**"):
            inner = tok[2:-2]
            add_formatted_runs(
                paragraph,
                inner,
                base_size=base_size,
                base_color=base_color,
                base_bold=True,
                base_italic=base_italic,
                highlight_blanks=highlight_blanks,
            )
        elif tok.startswith("*") and tok.endswith("*"):
            inner = tok[1:-1]
            add_formatted_runs(
                paragraph,
                inner,
                base_size=base_size,
                base_color=base_color,
                base_bold=base_bold,
                base_italic=True,
                highlight_blanks=highlight_blanks,
            )
        elif tok.startswith("`") and tok.endswith("`"):
            inner = tok[1:-1]
            r = paragraph.add_run(inner)
            r.font.name = "Consolas"
            r.font.size = Pt(max(base_size - 0.5, 8.5))
            r.font.color.rgb = RGB_NAVY
            r.bold = base_bold
            apply_run_shading(r, "F1F5F9")
        elif tok.startswith("[") and tok.endswith("]"):
            # Skip checkbox markers like [ ] or [x]
            if tok in ("[ ]", "[x]", "[X]"):
                r = paragraph.add_run("\u2610 " if tok == "[ ]" else "\u2611 ")
                r.font.name = "Calibri"
                r.font.size = Pt(base_size)
                r.font.color.rgb = base_color
            elif highlight_blanks:
                r = paragraph.add_run(tok)
                r.font.name = "Calibri"
                r.font.size = Pt(base_size)
                r.bold = True
                r.font.color.rgb = RGB_ALERT_DARK
                apply_run_shading(r, HEX_TINT_ALERT)
            else:
                r = paragraph.add_run(tok)
                r.font.name = "Calibri"
                r.font.size = Pt(base_size)
                r.font.color.rgb = base_color
                r.bold = base_bold
                r.italic = base_italic
        pos = m.end()

    if pos < len(cleaned):
        r = paragraph.add_run(cleaned[pos:])
        r.font.name = "Calibri"
        r.font.size = Pt(base_size)
        r.font.color.rgb = base_color
        r.bold = base_bold
        r.italic = base_italic


def add_callout_box(doc: Document, title: str | None, paragraphs: list[str], tone: str = "note", highlight_blanks: bool = True) -> None:
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Inches(7.0)
    cell = tbl.cell(0, 0)
    cell.width = Inches(7.0)

    if tone == "warning":
        fill_hex = HEX_TINT_ALERT
        accent_hex = HEX_ALERT
        border_hex = "FED7AA"
    elif tone == "sample":
        fill_hex = HEX_TINT_TEAL
        accent_hex = HEX_TEAL
        border_hex = "A5F3FC"
    else:
        fill_hex = HEX_TINT_NAVY
        accent_hex = HEX_NAVY
        border_hex = "B8CBE0"

    set_cell_shading(cell, fill_hex)
    set_cell_margins(cell, top=100, bottom=100, left=160, right=140)
    set_cell_borders(
        cell,
        top={"val": "single", "sz": 4, "color": border_hex},
        bottom={"val": "single", "sz": 4, "color": border_hex},
        right={"val": "single", "sz": 4, "color": border_hex},
        left={"val": "single", "sz": 24, "color": accent_hex},
    )
    set_row_cant_split(tbl.rows[0])

    first = True
    if title:
        p = cell.paragraphs[0]
        first = False
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(3)
        r = p.add_run(title)
        r.font.name = "Calibri"
        r.font.size = Pt(10)
        r.bold = True
        r.font.color.rgb = RGB_ALERT_DARK if tone == "warning" else (RGB_TEAL if tone == "sample" else RGB_NAVY)

    for idx, ptext in enumerate(paragraphs):
        p = cell.paragraphs[0] if first else cell.add_paragraph()
        first = False
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(3 if idx < len(paragraphs) - 1 else 0)
        p.paragraph_format.line_spacing = 1.15
        if ptext.startswith("- "):
            p.paragraph_format.left_indent = Inches(0.2)
            r_bul = p.add_run("\u2022 ")
            r_bul.font.name = "Calibri"
            r_bul.font.size = Pt(9.5)
            r_bul.font.color.rgb = RGB_TEXT
            add_formatted_runs(p, ptext[2:], base_size=9.5, highlight_blanks=highlight_blanks)
        else:
            add_formatted_runs(p, ptext, base_size=9.5, highlight_blanks=highlight_blanks)

    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(4)


def build_docx(md_path: Path, out_docx: Path, doc_title: str, is_sample: bool = False) -> None:
    raw = md_path.read_text(encoding="utf-8")
    blocks = parse_markdown_blocks(raw)

    doc = Document()

    # Configure page setup (US Letter, 0.75 in margins)
    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11.0)
    section.top_margin = Inches(0.75)
    section.bottom_margin = Inches(0.75)
    section.left_margin = Inches(0.75)
    section.right_margin = Inches(0.75)
    section.different_first_page_header_footer = True

    # Normal style
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10)
    normal.font.color.rgb = RGB_TEXT

    # Running Header (pages 2+)
    hdr = section.header.paragraphs[0]
    hdr.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r_hdr = hdr.add_run(f"{doc_title} | {KIT_TITLE}")
    r_hdr.font.name = "Calibri"
    r_hdr.font.size = Pt(8.5)
    r_hdr.font.color.rgb = RGB_MUTED

    # Running Footer (first page and subsequent pages)
    for ftr_obj in (section.first_page_footer, section.footer):
        ftr = ftr_obj.paragraphs[0]
        ftr.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r_f1 = ftr.add_run(f"{KIT_TITLE} | CC BY 4.0 | Not legal advice | Page ")
        r_f1.font.name = "Calibri"
        r_f1.font.size = Pt(8.5)
        r_f1.font.color.rgb = RGB_MUTED
        r_pg = ftr.add_run()
        r_pg.font.name = "Calibri"
        r_pg.font.size = Pt(8.5)
        r_pg.font.color.rgb = RGB_MUTED
        add_page_number_field(r_pg)

    # Top Title & Instruction Box
    title_text = doc_title
    start_idx = 0
    if blocks and blocks[0]["type"] == "heading" and blocks[0]["level"] == 1:
        title_text = strip_markdown_links_for_docx(blocks[0]["text"])
        start_idx = 1

    # Eyebrow line
    p_eye = doc.add_paragraph()
    p_eye.paragraph_format.space_before = Pt(0)
    p_eye.paragraph_format.space_after = Pt(2)
    r_eye = p_eye.add_run(KIT_TITLE.upper())
    r_eye.font.name = "Calibri"
    r_eye.font.size = Pt(8.5)
    r_eye.bold = True
    r_eye.font.color.rgb = RGB_TEAL

    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(8)
    r_title = p_title.add_run(title_text)
    r_title.font.name = "Calibri"
    r_title.font.size = Pt(19)
    r_title.bold = True
    r_title.font.color.rgb = RGB_NAVY
    add_bottom_border_to_paragraph(p_title, HEX_TEAL, sz=12)

    if not is_sample:
        add_callout_box(
            doc,
            "How to use this editable template",
            [
                "Replace every highlighted blank like [Your district name] with your district's details, save a copy for your team, and keep a printed copy in your offline emergency binder. To edit in Google Docs, upload this Word file to Google Drive, right-click it, and choose Open with Google Docs."
            ],
            tone="note",
            highlight_blanks=True,
        )

    highlight_blanks = not is_sample

    for blk in blocks[start_idx:]:
        btype = blk["type"]
        if btype == "heading":
            lvl = blk["level"]
            p = doc.add_paragraph()
            p.paragraph_format.keep_with_next = True
            if lvl == 2:
                p.paragraph_format.space_before = Pt(13)
                p.paragraph_format.space_after = Pt(4)
                add_formatted_runs(p, blk["text"], base_size=13.5, base_color=RGB_NAVY, base_bold=True, highlight_blanks=highlight_blanks)
                add_bottom_border_to_paragraph(p, HEX_BORDER, sz=6)
            elif lvl == 3:
                p.paragraph_format.space_before = Pt(10)
                p.paragraph_format.space_after = Pt(3)
                add_formatted_runs(p, blk["text"], base_size=11.5, base_color=RGB_SECONDARY, base_bold=True, highlight_blanks=highlight_blanks)
            else:
                p.paragraph_format.space_before = Pt(8)
                p.paragraph_format.space_after = Pt(2)
                add_formatted_runs(p, blk["text"], base_size=10.5, base_color=RGB_TEXT, base_bold=True, highlight_blanks=highlight_blanks)

        elif btype == "paragraph":
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(5.5)
            p.paragraph_format.line_spacing = 1.15
            add_formatted_runs(p, blk["text"], base_size=10.0, highlight_blanks=highlight_blanks)

        elif btype == "diagram_note":
            add_callout_box(
                doc,
                "Workflow and Decision Summary",
                [re.sub(r"^Diagram description:\s*", "", blk["text"], flags=re.I)],
                tone="sample",
                highlight_blanks=highlight_blanks,
            )

        elif btype == "blockquote":
            add_callout_box(doc, None, blk["paragraphs"], tone=blk["tone"], highlight_blanks=highlight_blanks)

        elif btype == "hr":
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.space_after = Pt(6)
            add_bottom_border_to_paragraph(p, HEX_BORDER, sz=6)

        elif btype == "ul":
            for item in blk["items"]:
                p = doc.add_paragraph()
                indent = 0.42 if item.get("sub") else 0.22
                p.paragraph_format.left_indent = Inches(indent)
                p.paragraph_format.first_line_indent = Inches(-0.18)
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(3)
                p.paragraph_format.line_spacing = 1.15
                if item.get("task"):
                    prefix = "\u2611 " if item.get("checked") else "\u2610 "
                else:
                    prefix = "\u25E6 " if item.get("sub") else "\u2022 "
                r_pre = p.add_run(prefix)
                r_pre.font.name = "Calibri"
                r_pre.font.size = Pt(10)
                r_pre.font.color.rgb = RGB_NAVY if item.get("task") else RGB_TEAL
                add_formatted_runs(p, item["text"], base_size=10.0, highlight_blanks=highlight_blanks)

        elif btype == "ol":
            for item in blk["items"]:
                p = doc.add_paragraph()
                if item.get("sub"):
                    p.paragraph_format.left_indent = Inches(0.45)
                    p.paragraph_format.first_line_indent = Inches(-0.18)
                    prefix = "\u2022 "
                else:
                    p.paragraph_format.left_indent = Inches(0.26)
                    p.paragraph_format.first_line_indent = Inches(-0.22)
                    prefix = f"{item['num']}. "
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(3)
                p.paragraph_format.line_spacing = 1.15
                r_pre = p.add_run(prefix)
                r_pre.font.name = "Calibri"
                r_pre.font.size = Pt(10)
                r_pre.bold = not item.get("sub")
                r_pre.font.color.rgb = RGB_NAVY
                add_formatted_runs(p, item["text"], base_size=10.0, highlight_blanks=highlight_blanks)

        elif btype == "code":
            add_callout_box(doc, None, blk["text"].splitlines(), tone="note", highlight_blanks=highlight_blanks)

        elif btype == "table":
            headers = blk["headers"]
            rows = blk["rows"]
            ncols = len(headers)
            if ncols == 0:
                continue
            tbl = doc.add_table(rows=1 + len(rows), cols=ncols)
            tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
            tbl.autofit = True
            set_table_borders(tbl, color=HEX_BORDER, sz=4)

            total_width_in = 7.0
            # Estimate proportional column widths from average content lengths
            col_scores = []
            for c_idx in range(ncols):
                samples = [len(strip_markdown_links_for_docx(headers[c_idx]))]
                for r in rows[:8]:
                    samples.append(min(len(strip_markdown_links_for_docx(r[c_idx])), 90))
                score = max(10, sum(samples) / max(1, len(samples)))
                col_scores.append(score)
            score_sum = sum(col_scores)
            col_widths = [max(0.65, total_width_in * (s / score_sum)) for s in col_scores]
            # Normalize to exactly 7.0 in
            scale = total_width_in / sum(col_widths)
            col_widths = [w * scale for w in col_widths]

            # Header row
            hdr_row = tbl.rows[0]
            set_row_header(hdr_row)
            set_row_cant_split(hdr_row)
            for c_idx, h_text in enumerate(headers):
                cell = hdr_row.cells[c_idx]
                cell.width = Inches(col_widths[c_idx])
                cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                set_cell_shading(cell, HEX_NAVY)
                set_cell_margins(cell, top=80, bottom=80, left=95, right=95)
                p = cell.paragraphs[0]
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                p.paragraph_format.line_spacing = 1.1
                add_formatted_runs(p, h_text, base_size=9.0, base_color=RGB_WHITE, base_bold=True, highlight_blanks=False)

            # Data rows
            for r_idx, r_data in enumerate(rows):
                row = tbl.rows[r_idx + 1]
                set_row_cant_split(row)
                is_alt = r_idx % 2 == 1
                for c_idx, c_text in enumerate(r_data):
                    cell = row.cells[c_idx]
                    cell.width = Inches(col_widths[c_idx])
                    cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
                    if is_alt:
                        set_cell_shading(cell, HEX_ROW_ALT)
                    set_cell_margins(cell, top=70, bottom=70, left=95, right=95)
                    p = cell.paragraphs[0]
                    p.paragraph_format.space_before = Pt(0)
                    p.paragraph_format.space_after = Pt(0)
                    p.paragraph_format.line_spacing = 1.12
                    add_formatted_runs(p, c_text, base_size=8.8, highlight_blanks=highlight_blanks)

            spacer = doc.add_paragraph()
            spacer.paragraph_format.space_before = Pt(0)
            spacer.paragraph_format.space_after = Pt(4)

    out_docx.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out_docx))


# =============================================================================
# CLEAN PDF BUILDER (via headless Microsoft Edge)
# =============================================================================

PDF_CSS = """
@page { size: letter portrait; margin: 0.6in 0.6in 0.65in 0.6in; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  font-size: 9.8pt;
  line-height: 1.46;
  color: #0F172A;
  margin: 0;
  padding: 0;
}
.doc-eyebrow {
  font-size: 8pt;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #0E7490;
  margin: 0 0 4px;
}
h1 {
  font-size: 19pt;
  line-height: 1.18;
  color: #0B1F3A;
  margin: 0 0 10px;
  padding-bottom: 7px;
  border-bottom: 2.5px solid #0E7490;
}
h2 {
  font-size: 13pt;
  line-height: 1.25;
  color: #0B1F3A;
  margin: 16px 0 6px;
  padding-bottom: 3px;
  border-bottom: 1.5px solid #CBD5E1;
  break-after: avoid;
  page-break-after: avoid;
}
h3 {
  font-size: 11pt;
  line-height: 1.3;
  color: #13325B;
  margin: 12px 0 5px;
  break-after: avoid;
  page-break-after: avoid;
}
h4 {
  font-size: 10pt;
  color: #0F172A;
  margin: 10px 0 4px;
  break-after: avoid;
  page-break-after: avoid;
}
p { margin: 0 0 7px; }
ul, ol { margin: 0 0 8px; padding-left: 18px; }
li { margin-bottom: 3.5px; }
ul.task-list { list-style: none; padding-left: 2px; }
ul.task-list li { padding-left: 18px; text-indent: -18px; }
.chk-box { font-weight: 700; color: #0B1F3A; margin-right: 4px; }
hr { border: 0; border-top: 1px solid #CBD5E1; margin: 12px 0; }
code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 8.8pt;
  background: #F1F5F9;
  padding: 1px 4px;
  border-radius: 3px;
  border: 1px solid #E2E8F0;
}
.ph {
  background: #FFF7ED;
  color: #9A3412;
  font-weight: 700;
  padding: 0.5px 3.5px;
  border-radius: 3px;
  border: 1px solid #FDBA74;
}
.callout {
  border-radius: 6px;
  padding: 8px 11px;
  margin: 10px 0;
  border: 1px solid #B8CBE0;
  border-left: 4px solid #0B1F3A;
  background: #EDF2F8;
  break-inside: avoid;
  page-break-inside: avoid;
  font-size: 9.3pt;
}
.callout--warning {
  background: #FFF7ED;
  border-color: #FED7AA;
  border-left-color: #C2410C;
}
.callout--sample {
  background: #ECFEFF;
  border-color: #A5F3FC;
  border-left-color: #0E7490;
}
.callout-title {
  font-weight: 800;
  color: #0B1F3A;
  margin-bottom: 3px;
}
.callout--warning .callout-title { color: #9A3412; }
.callout--sample .callout-title { color: #0E7490; }
.callout p:last-child { margin-bottom: 0; }
table {
  width: 100%;
  border-collapse: collapse;
  margin: 9px 0 11px;
  font-size: 8.6pt;
  line-height: 1.32;
}
thead { display: table-header-group; }
tr { break-inside: avoid; page-break-inside: avoid; }
th, td {
  border: 1px solid #CBD5E1;
  padding: 5px 6.5px;
  text-align: left;
  vertical-align: top;
}
thead th {
  background: #0B1F3A;
  color: #FFFFFF;
  font-weight: 700;
}
tbody tr:nth-child(even) { background: #F8FAFC; }
a { color: #0E7490; text-decoration: underline; }
.doc-footer {
  margin-top: 14px;
  padding-top: 6px;
  border-top: 1px solid #CBD5E1;
  font-size: 8pt;
  color: #475569;
  display: flex;
  justify-content: space-between;
}
"""


def render_inline_html(text: str, highlight_blanks: bool = True) -> str:
    """Convert inline markdown to clean HTML with highlighted plain-language blanks."""
    # First replace markdown links with temporary markers so escaping doesn't corrupt them
    links: list[tuple[str, str]] = []

    def _link_repl(m: re.Match[str]) -> str:
        label = m.group(1)
        url = m.group(2).strip()
        idx = len(links)
        links.append((label, url))
        return f"\x00LINK{idx}\x00"

    temp = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", _link_repl, text)
    escaped = html.escape(temp)

    # Bold, italic, inline code
    escaped = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", escaped)
    escaped = re.sub(r"`([^`]+)`", r"<code>\1</code>", escaped)

    # Highlight plain-language blanks
    if highlight_blanks:
        def _ph_repl(m: re.Match[str]) -> str:
            tok = m.group(0)
            if tok in ("[ ]", "[x]", "[X]"):
                return "\u2610" if tok == "[ ]" else "\u2611"
            return f'<span class="ph">{tok}</span>'

        escaped = re.sub(r"\[[^\[\]]{1,}\]", _ph_repl, escaped)
    else:
        escaped = escaped.replace("[ ]", "\u2610").replace("[x]", "\u2611").replace("[X]", "\u2611")

    # Restore links
    for idx, (label, url) in enumerate(links):
        lbl_html = render_inline_html(label, highlight_blanks=False)
        if url.startswith("http://") or url.startswith("https://"):
            replacement = f'<a href="{html.escape(url, quote=True)}">{lbl_html}</a>'
        else:
            replacement = f"<strong>{lbl_html}</strong>"
        escaped = escaped.replace(f"\x00LINK{idx}\x00", replacement)

    return escaped


def build_pdf(md_path: Path, out_pdf: Path, doc_title: str, is_sample: bool = False) -> None:
    raw = md_path.read_text(encoding="utf-8")
    blocks = parse_markdown_blocks(raw)
    highlight_blanks = not is_sample

    title_text = doc_title
    start_idx = 0
    if blocks and blocks[0]["type"] == "heading" and blocks[0]["level"] == 1:
        title_text = strip_markdown_links_for_docx(blocks[0]["text"])
        start_idx = 1

    parts = [
        f'<div class="doc-eyebrow">{html.escape(KIT_TITLE)}</div>',
        f"<h1>{html.escape(title_text)}</h1>",
    ]
    if not is_sample:
        parts.append(
            '<div class="callout">'
            '<div class="callout-title">How to use this editable template</div>'
            '<p>Download the companion Word (.docx) copy to edit this document, or use this PDF for printing and offline review. '
            'Replace every highlighted blank like <span class="ph">[Your district name]</span> with your district details and store a printed copy in your offline emergency binder.</p>'
            "</div>"
        )

    for blk in blocks[start_idx:]:
        btype = blk["type"]
        if btype == "heading":
            lvl = blk["level"]
            parts.append(f"<h{lvl}>{render_inline_html(blk['text'], highlight_blanks=highlight_blanks)}</h{lvl}>")
        elif btype == "paragraph":
            parts.append(f"<p>{render_inline_html(blk['text'], highlight_blanks=highlight_blanks)}</p>")
        elif btype == "diagram_note":
            desc = re.sub(r"^Diagram description:\s*", "", blk["text"], flags=re.I)
            parts.append(
                '<div class="callout callout--sample">'
                '<div class="callout-title">Workflow and Decision Summary</div>'
                f"<p>{render_inline_html(desc, highlight_blanks=highlight_blanks)}</p>"
                "</div>"
            )
        elif btype == "blockquote":
            cls = "callout"
            if blk["tone"] == "warning":
                cls += " callout--warning"
            elif blk["tone"] == "sample":
                cls += " callout--sample"
            inner = []
            for ptext in blk["paragraphs"]:
                if ptext.startswith("- "):
                    inner.append(f"<p>&bull; {render_inline_html(ptext[2:], highlight_blanks=highlight_blanks)}</p>")
                else:
                    inner.append(f"<p>{render_inline_html(ptext, highlight_blanks=highlight_blanks)}</p>")
            parts.append(f'<div class="{cls}">{"".join(inner)}</div>')
        elif btype == "hr":
            parts.append("<hr>")
        elif btype == "ul":
            is_task = any(it.get("task") for it in blk["items"])
            cls = ' class="task-list"' if is_task else ""
            lis = []
            for it in blk["items"]:
                if it.get("task"):
                    box = "&#9745;" if it.get("checked") else "&#9744;"
                    lis.append(f'<li><span class="chk-box">{box}</span>{render_inline_html(it["text"], highlight_blanks=highlight_blanks)}</li>')
                else:
                    lis.append(f'<li>{render_inline_html(it["text"], highlight_blanks=highlight_blanks)}</li>')
            parts.append(f"<ul{cls}>{''.join(lis)}</ul>")
        elif btype == "ol":
            lis = [f'<li>{render_inline_html(it["text"], highlight_blanks=highlight_blanks)}</li>' for it in blk["items"]]
            parts.append(f"<ol>{''.join(lis)}</ol>")
        elif btype == "code":
            parts.append(f"<pre><code>{html.escape(blk['text'])}</code></pre>")
        elif btype == "table":
            ths = "".join(f"<th>{render_inline_html(h, highlight_blanks=False)}</th>" for h in blk["headers"])
            trs = []
            for r in blk["rows"]:
                tds = "".join(f"<td>{render_inline_html(c, highlight_blanks=highlight_blanks)}</td>" for c in r)
                trs.append(f"<tr>{tds}</tr>")
            parts.append(f"<table><thead><tr>{ths}</tr></thead><tbody>{''.join(trs)}</tbody></table>")

    parts.append(
        f'<div class="doc-footer"><span>{html.escape(KIT_TITLE)}</span><span>Content: CC BY 4.0 | Not legal advice</span></div>'
    )

    full_html = (
        f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
        f"<title>{html.escape(title_text)}</title><style>{PDF_CSS}</style></head>"
        f"<body>{''.join(parts)}</body></html>"
    )
    assert "\u2014" not in full_html and "\u2013" not in full_html, f"Found forbidden dash in PDF HTML for {md_path}"

    out_pdf.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp_html = Path(tmpdir) / f"{out_pdf.stem}.html"
        tmp_html.write_text(full_html, encoding="utf-8")
        subprocess.run(
            [
                EDGE_BIN,
                "--headless=new",
                "--disable-gpu",
                "--no-sandbox",
                "--run-all-compositor-stages-before-draw",
                "--no-pdf-header-footer",
                "--print-to-pdf-no-header",
                f"--print-to-pdf={out_pdf}",
                f"file://{tmp_html}",
            ],
            check=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
        )


# =============================================================================
# EXCEL (.xlsx) BUILDER
# =============================================================================

def format_csv_header(raw_header: str) -> str:
    clean = raw_header.strip()
    special = {
        "Current_Status_NotStarted_Partial_Verified": "Current Status (Not Started / Partial / Verified)",
        "NIST_CSF_2_0_Function": "NIST CSF 2.0 Function",
        "NIST_CSF_2_0_Category": "NIST CSF 2.0 Category",
        "CCRE_Roadmap_Stage": "CCRE Roadmap Stage",
        "Timestamp_UTC_or_Local": "Timestamp (UTC or Local)",
        "Phase_CSF_Function": "Phase (CSF Function)",
        "Mobile_or_24x7_Hotline": "Mobile or 24/7 Hotline",
    }
    if clean in special:
        return special[clean]
    return sanitize_dashes(clean.replace("_", " "))


def build_excel(csv_rel: str, slug: str, sheet_title: str) -> Path:
    src_path = ROOT / csv_rel
    out_xlsx = EXCEL_DIR / f"{slug}.xlsx"
    out_xlsx.parent.mkdir(parents=True, exist_ok=True)

    wb = Workbook()
    ws = wb.active
    ws.title = sheet_title[:31]

    with src_path.open("r", encoding="utf-8-sig", newline="") as f:
        reader = list(csv.reader(f))

    if not reader:
        raise ValueError(f"Empty CSV: {csv_rel}")

    headers = [format_csv_header(h) for h in reader[0]]
    data_rows = [[friendly_placeholders(cell) for cell in row] for row in reader[1:]]

    header_fill = PatternFill(start_color=HEX_NAVY, end_color=HEX_NAVY, fill_type="solid")
    alt_fill = PatternFill(start_color=HEX_ROW_ALT, end_color=HEX_ROW_ALT, fill_type="solid")
    blank_fill = PatternFill(start_color=HEX_TINT_ALERT, end_color=HEX_TINT_ALERT, fill_type="solid")

    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    body_font = Font(name="Calibri", size=10, color=HEX_TEXT)
    blank_font = Font(name="Calibri", size=10, bold=False, color=HEX_ALERT_DARK)

    thin_side = Side(border_style="thin", color=HEX_BORDER)
    border = Border(left=thin_side, right=thin_side, top=thin_side, bottom=thin_side)

    ws.append(headers)
    ws.row_dimensions[1].height = 28
    for col_idx in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=col_idx)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
        cell.border = border

    for r_idx, row in enumerate(data_rows, start=2):
        # Pad row if shorter than header
        padded = row + [""] * (len(headers) - len(row))
        ws.append(padded[: len(headers)])
        max_lines = 1
        for col_idx, val in enumerate(padded[: len(headers)], start=1):
            cell = ws.cell(row=r_idx, column=col_idx)
            cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
            cell.border = border
            if "[" in val and "]" in val:
                cell.font = blank_font
                cell.fill = blank_fill
            else:
                cell.font = body_font
                if r_idx % 2 == 1:
                    cell.fill = alt_fill
            # Estimate wrapped lines
            est_lines = max(1, (len(val) // 34) + 1)
            if est_lines > max_lines:
                max_lines = est_lines
        ws.row_dimensions[r_idx].height = max(22, min(80, max_lines * 15 + 6))

    # Auto-fit column widths with reasonable bounds
    for col_idx in range(1, len(headers) + 1):
        col_letter = get_column_letter(col_idx)
        max_len = len(str(headers[col_idx - 1]))
        for r_idx in range(2, len(data_rows) + 2):
            val = str(ws.cell(row=r_idx, column=col_idx).value or "")
            if len(val) > max_len:
                max_len = len(val)
        width = max(15, min(44, max_len + 4))
        ws.column_dimensions[col_letter].width = width

    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    ws.page_setup.orientation = ws.ORIENTATION_LANDSCAPE
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    wb.save(str(out_xlsx))
    return out_xlsx


# =============================================================================
# ZIP BUNDLES
# =============================================================================

README_AI_PROMPTS = """CYBERSECURITY TABLETOP AND INCIDENT RESPONSE KIT
AI PROMPT BUNDLE - QUICK START AND PRIVACY RULES
========================================================================

HOW TO USE THIS BUNDLE (5 MINUTES)
------------------------------------------------------------------------
1. Unzip this folder on your computer.
2. Open your district-approved AI assistant (use only a district-managed
   education or enterprise account where model training on uploads is off).
3. Upload ONLY the 1 or 2 Markdown (.md) files you need from this folder.
4. Copy and paste one of the prompts below, fill in only general,
   non-sensitive district details (like student count and school count),
   and review every line of the draft with your team before using it.

STRICT SECURITY AND PRIVACY RULES (READ FIRST)
------------------------------------------------------------------------
- NEVER upload or paste real incident logs, IP addresses, hostnames,
  network diagrams, vulnerability scans, passwords, credentials, active
  incident details, cyber insurance policy numbers, or student/staff
  personally identifiable information (PII).
- NEVER upload your filled-in contact roster or a live incident log.
- Humans must review all output line by line and confirm legal, privacy,
  and breach notification rules with district legal counsel.

INCLUDED CORE TEMPLATES
------------------------------------------------------------------------
- incident-response-playbook.md (Default first document)
- role-cards.md
- multi-agency-coordination.md
- after-action-report.md
- comms-templates.md
- emergency-patch-preauthorization.md

COPY-PASTE STARTER PROMPTS
------------------------------------------------------------------------

PROMPT 1: CUSTOMIZE THE INCIDENT RESPONSE PLAYBOOK FOR OUR DISTRICT SIZE
(Upload: incident-response-playbook.md)

Use only the uploaded incident-response-playbook.md file. Do not invent
laws, statistics, NIST control IDs, or vendor names. Tailor the severity
matrix and first-hour checklist for a K-12 public school district with
approximately [Number of students, e.g., 3,500] students, [Number of
schools, e.g., 6] schools, and an IT team of [Team size, e.g., 5] staff.
Keep all [Your ...] blanks intact, keep all life-safety and legal-review
reminders, and end with 5 local decisions our Superintendent, CIO, and
Legal Counsel should confirm together.

PROMPT 2: ADAPT THE 8 ROLE CARDS TO OUR STAFFING CHART
(Upload: role-cards.md)

Use only the uploaded role-cards.md file. Adapt all eight incident
response role cards for our district staffing structure (titles only,
no real names): [Describe your roles, e.g., Director of Technology covers
CIO and Cybersecurity Lead; Superintendent covers PIO with an executive
assistant; Business Manager covers Finance/Operations; Outside Counsel
covers Legal]. Make sure no first-60-minute duty or backup isolation
authority step is dropped, and flag any single points of failure.

PROMPT 3: TURN ANONYMIZED TABLETOP NOTES INTO AN AFTER-ACTION REPORT
(Upload: after-action-report.md)

Use only the uploaded after-action-report.md file and the strictly
anonymized tabletop notes below. Draft a blameless After-Action Report
and Improvement Plan with concrete 30, 60, and 90 day actions. Keep
[Owner role] and [Date: YYYY-MM-DD] blanks wherever my notes do not
specify them, and list items our team must verify before filing this
report as readiness evidence.

Anonymized tabletop notes (confirm zero real names, IPs, hostnames, or PII):
[Paste sanitized notes here]

PROMPT 4: PRE-DRAFT STAFF AND FAMILY HOLDING STATEMENTS
(Upload: comms-templates.md)

Use only the uploaded comms-templates.md file. Pre-draft plain-language
holding statements for Staff, Families, School Board, and Front-Office
Phone Scripts for a [Non-sensitive scenario, e.g., morning network
disruption or third-party vendor incident] in a K-12 school district.
Keep all [Your ...] blanks intact. Follow every rule strictly: do not
speculate on root cause, do not promise "no data was accessed", and do
not use the legal term "data breach" before legal and forensic clearance.

------------------------------------------------------------------------
Content license: CC BY 4.0 | Not legal advice
"""


def build_zips(core_docx_paths: list[Path]) -> None:
    # 1. Starter Word Kit ZIP (ONLY the 6 core .docx files at root of ZIP)
    starter_zip = DOWNLOADS_DIR / f"{REPO_SLUG}-starter-word-kit.zip"
    with zipfile.ZipFile(starter_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for p in core_docx_paths:
            zf.write(p, arcname=p.name)
    print(f"  built {starter_zip.relative_to(ROOT)} ({len(core_docx_paths)} .docx files)")

    # 2. AI Prompt Bundle ZIP (6 core .md templates with friendly blanks + README-AI-PROMPTS.txt)
    ai_zip = DOWNLOADS_DIR / f"{REPO_SLUG}-ai-prompt-bundle.zip"
    assert "\u2014" not in README_AI_PROMPTS and "\u2013" not in README_AI_PROMPTS
    with zipfile.ZipFile(ai_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("README-AI-PROMPTS.txt", README_AI_PROMPTS)
        for item in CORE_TEMPLATES:
            src_path = ROOT / item["src"]
            raw = src_path.read_text(encoding="utf-8")
            clean_md = friendly_placeholders(raw)
            zf.writestr(f"{item['slug']}.md", clean_md)
    print(f"  built {ai_zip.relative_to(ROOT)} ({len(CORE_TEMPLATES)} .md files + README-AI-PROMPTS.txt)")


def main() -> None:
    if not Path(EDGE_BIN).exists():
        print(f"ERROR: Microsoft Edge not found at {EDGE_BIN}", file=sys.stderr)
        sys.exit(1)

    WORD_DIR.mkdir(parents=True, exist_ok=True)
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    EXCEL_DIR.mkdir(parents=True, exist_ok=True)

    print("Building Word (.docx) and PDF files for core templates...")
    core_docx_paths: list[Path] = []
    for item in CORE_TEMPLATES:
        src = ROOT / item["src"]
        if not src.exists():
            raise FileNotFoundError(f"Missing core template: {src}")
        out_docx = WORD_DIR / f"{item['slug']}.docx"
        out_pdf = PDF_DIR / f"{item['slug']}.pdf"
        build_docx(src, out_docx, item["title"], is_sample=False)
        build_pdf(src, out_pdf, item["title"], is_sample=False)
        core_docx_paths.append(out_docx)
        print(f"  built {out_docx.relative_to(ROOT)} and {out_pdf.relative_to(ROOT)}")

    print("Building PDF and Word files for completed sample documents...")
    for item in SAMPLE_DOCS:
        src = ROOT / item["src"]
        if src.exists():
            out_pdf = PDF_DIR / f"{item['slug']}.pdf"
            out_docx = WORD_DIR / f"{item['slug']}.docx"
            build_docx(src, out_docx, item["title"], is_sample=True)
            build_pdf(src, out_pdf, item["title"], is_sample=True)
            print(f"  built {out_docx.relative_to(ROOT)} and {out_pdf.relative_to(ROOT)}")
        else:
            print(f"  note: sample doc not present yet ({item['src']}); skipping.")

    print("Building Excel (.xlsx) workbooks from CSV templates...")
    for csv_rel, slug, sheet_title in CSV_FILES:
        out_xlsx = build_excel(csv_rel, slug, sheet_title)
        print(f"  built {out_xlsx.relative_to(ROOT)}")

    print("Building starter ZIP bundles...")
    build_zips(core_docx_paths)
    print("All downloads built successfully.")



def check_drive_copy_mapping() -> None:
    """Warn when a downloadable template has no Google Drive copy mapped.

    The Google Docs and Google Sheets copy links come from
    data/google-drive-copies.json. Completed sample documents are not hosted in Drive.
    """
    import json

    mapping_path = ROOT / "data" / "google-drive-copies.json"
    if not mapping_path.exists():
        print("WARNING: data/google-drive-copies.json is missing; no Google Drive copy links can be built.")
        return
    mapping = json.loads(mapping_path.read_text(encoding="utf-8"))
    docs = set((mapping.get("docs") or {}).keys())
    sheets = set((mapping.get("sheets") or {}).keys())
    word_dir = DOWNLOADS_DIR / "word"
    excel_dir = DOWNLOADS_DIR / "excel"
    word = {p.stem for p in word_dir.glob("*.docx") if not p.stem.startswith("sample-")} if word_dir.exists() else set()
    excel = {p.stem for p in excel_dir.glob("*.xlsx")} if excel_dir.exists() else set()
    problems = []
    for slug in sorted(word - docs):
        problems.append(f"Word template '{slug}' has no Google Doc ID in data/google-drive-copies.json")
    for slug in sorted(excel - sheets):
        problems.append(f"Excel tracker '{slug}' has no Google Sheet ID in data/google-drive-copies.json")
    for slug in sorted(docs - word):
        problems.append(f"Google Doc mapping '{slug}' has no matching downloads/word/{slug}.docx")
    for slug in sorted(sheets - excel):
        problems.append(f"Google Sheet mapping '{slug}' has no matching downloads/excel/{slug}.xlsx")
    for kind in ("docs", "sheets"):
        for slug, entry in (mapping.get(kind) or {}).items():
            if not (entry or {}).get("id"):
                problems.append(f"Mapping '{slug}' has an empty Drive ID")
    if problems:
        for p in problems:
            print(f"WARNING: {p}")
        print("WARNING: Update the Drive copies and data/google-drive-copies.json (see AGENTS.md).")
    else:
        print(f"Google Drive copy mapping OK: {len(docs)} Docs and {len(sheets)} Sheets mapped.")

if __name__ == "__main__":
    main()
    check_drive_copy_mapping()
