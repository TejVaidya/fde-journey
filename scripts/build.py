#!/usr/bin/env python3
"""Build step: content/module-N.md -> site/data.js (for the app) and pdf/module-N-*.pdf.

Usage: python3 scripts/build.py [--no-pdf]
"""
import html
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
SITE = ROOT / "docs"
PDF = ROOT / "pdf"


def parse(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
    meta_raw, body = m.group(1), m.group(2)
    meta = {}
    for line in meta_raw.splitlines():
        k, v = line.split(":", 1)
        meta[k.strip()] = v.strip()
    sections, current = {}, None
    for line in body.splitlines():
        if line.startswith("## "):
            current = line[3:].strip()
            sections[current] = []
        elif current and line.strip():
            sections[current].append(line.rstrip())
    mod = {
        "id": int(meta["id"]),
        "title": meta["title"],
        "weeks": meta["weeks"],
        "outcome": meta["outcome"],
        "covers": meta.get("covers", ""),
        "lab": meta["lab"],
        "concepts": [],
        "failures": [],
        "resources": [],
        "labText": " ".join(sections.get("Lab", [])),
        "questions": [],
    }
    for line in sections.get("Core concepts", []):
        mm = re.match(r"- \*\*(.+?):\*\*\s*(.+)", line)
        mod["concepts"].append({"term": mm.group(1), "desc": mm.group(2)})
    mod["failures"] = [l[2:] for l in sections.get("How it fails in production", [])]
    mod["resources"] = [l[2:] for l in sections.get("Resources", [])]
    mod["questions"] = [re.sub(r"^\d+\.\s*", "", l) for l in sections.get("Exit self-test", [])]
    return mod


def inline(s: str) -> str:
    s = html.escape(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"`(.+?)`", r"<code>\1</code>", s)
    s = re.sub(r"(https?://[^\s<)]+[^\s<).,])", r'<a href="\1">\1</a>', s)
    return s


CSS = """
@page { size: A4; margin: 18mm 16mm; }
* { box-sizing: border-box; }
body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #1c2430; font-size: 10.5pt; line-height: 1.5; }
.kicker { color: #3b5bdb; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; font-size: 9pt; }
h1 { font-size: 24pt; margin: 4px 0 4px; line-height: 1.15; }
.weeks { color: #5b6574; margin-bottom: 14px; }
.outcome { background: #eef2ff; border-left: 4px solid #3b5bdb; padding: 10px 14px; margin: 10px 0 18px; border-radius: 4px; }
h2 { font-size: 13.5pt; margin: 20px 0 6px; padding-bottom: 3px; border-bottom: 1px solid #d5dbe6; break-after: avoid; }
ul, ol { margin: 6px 0 6px 20px; padding: 0; }
li { margin: 4px 0; break-inside: avoid; }
code { background: #f1f3f7; padding: 0 3px; border-radius: 3px; font-size: 9.5pt; }
a { color: #3b5bdb; word-break: break-all; }
.q { margin: 12px 0; break-inside: avoid; }
.q .line { border-bottom: 1px solid #c9d0dc; height: 22px; }
.check li { list-style: none; margin-left: -16px; }
.check li::before { content: "\\2610  "; }
.footer { margin-top: 24px; color: #7a8494; font-size: 8.5pt; }
"""


def module_html(mod: dict) -> str:
    n = mod["id"]
    parts = [
        f"<!doctype html><html><head><meta charset='utf-8'><title>Module {n}: {html.escape(mod['title'])}</title><style>{CSS}</style></head><body>",
        f"<div class='kicker'>FDE Journey &middot; Module {n} of 6</div>",
        f"<h1>{html.escape(mod['title'])}</h1>",
        f"<div class='weeks'>{html.escape(mod['weeks'])} &middot; about 8-10 hours a week<br>Covers {html.escape(mod['covers'])}</div>",
        f"<div class='outcome'><strong>By the end:</strong> {inline(mod['outcome'])}</div>",
        "<h2>Core concepts</h2><ul>",
    ]
    for c in mod["concepts"]:
        parts.append(f"<li><strong>{inline(c['term'])}:</strong> {inline(c['desc'])}</li>")
    parts.append("</ul><h2>How it fails in production</h2><ul>")
    parts += [f"<li>{inline(f)}</li>" for f in mod["failures"]]
    parts.append("</ul><h2>Resources</h2><ul>")
    parts += [f"<li>{inline(r)}</li>" for r in mod["resources"]]
    parts.append(f"</ul><h2>Lab</h2><p>{inline(mod['labText'])}</p>")
    parts.append("<p><strong>Definition of done:</strong></p><ul class='check'>")
    for item in [
        "One-page design doc written before code",
        "README with run steps",
        "At least one test or eval",
        "3-minute demo recording",
        "'What I would change for a real customer' note",
    ]:
        parts.append(f"<li>{item}</li>")
    parts.append("</ul><h2>Exit self-test</h2><p>Pass mark: 80% answered without notes, plus a 5-minute teach-back.</p>")
    for i, q in enumerate(mod["questions"], 1):
        parts.append(f"<div class='q'><strong>{i}. {inline(q)}</strong><div class='line'></div><div class='line'></div><div class='line'></div></div>")
    parts.append("<div class='footer'>Generated from content/module-%d.md. Edit the markdown, then run scripts/build.py.</div></body></html>" % n)
    return "".join(parts)


def parse_primer(path: Path) -> dict:
    sections, current = {}, None
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("## "):
            current = line[3:].strip()
            sections[current] = []
        elif current is not None:
            sections[current].append(line.rstrip())
    out = {"background": [], "topics": [], "glossary": []}
    for l in sections.get("Background knowledge", []):
        m = re.match(r"- \*\*(.+?)\*\*(?: \((.+?)\))?: (.+)", l)
        if m:
            body = m.group(3)
            what, _, chk = body.partition(" Check: ")
            out["background"].append({"area": m.group(1), "level": m.group(2) or "", "text": what, "check": chk})
    for l in sections.get("Glossary", []):
        m = re.match(r"- \*\*(.+?):\*\* (.+)", l)
        if m:
            out["glossary"].append({"term": m.group(1), "def": m.group(2)})
    for name, lines in sections.items():
        m = re.match(r"Topic (\d+): (.+)", name)
        if not m:
            continue
        tp = {"n": int(m.group(1)), "title": m.group(2), "module": 0, "prereqs": "", "idea": "", "steps": [], "code": "", "remember": "", "check": ""}
        in_code, code = False, []
        for l in lines:
            if l.startswith("```"):
                in_code = not in_code
                continue
            if in_code:
                code.append(l)
                continue
            mm = re.match(r"(module|prereqs|idea|remember|check): (.+)", l)
            if mm:
                tp[mm.group(1)] = int(mm.group(2)) if mm.group(1) == "module" else mm.group(2)
            elif re.match(r"\d+\. ", l):
                tp["steps"].append(re.sub(r"^\d+\.\s*", "", l))
        tp["code"] = "\n".join(code)
        out["topics"].append(tp)
    return out


def primer_html(p: dict) -> str:
    parts = [f"<!doctype html><html><head><meta charset='utf-8'><title>FDE revision guide</title><style>{CSS} .lvl{{color:#5b6574;font-size:9pt}} .topic{{break-inside:avoid-page}} pre{{background:#f1f3f7;padding:8px 10px;border-radius:6px;font-size:8.8pt;white-space:pre-wrap}} .tag{{background:#eef2ff;color:#3b5bdb;border-radius:10px;padding:1px 8px;font-size:8.5pt}} table{{border-collapse:collapse;width:100%}} td{{border-bottom:1px solid #e3e7ef;padding:4px 6px;vertical-align:top}}</style></head><body>",
             "<div class='kicker'>FDE Journey</div><h1>Revision guide and background knowledge</h1>",
             "<div class='weeks'>A short walkthrough of all 12 course topics, with what you need to know first.</div>",
             "<h2>Background knowledge</h2><ul>"]
    for b in p["background"]:
        lvl = f" <span class='lvl'>({html.escape(b['level'])})</span>" if b["level"] else ""
        chk = f" <em>Check: {inline(b['check'])}</em>" if b["check"] else ""
        parts.append(f"<li><strong>{inline(b['area'])}</strong>{lvl}: {inline(b['text'])}{chk}</li>")
    parts.append("</ul>")
    for tp in p["topics"]:
        parts.append(f"<div class='topic'><h2>Topic {tp['n']}: {html.escape(tp['title'])} <span class='tag'>Module {tp['module']}</span></h2>")
        parts.append(f"<p><strong>Know first:</strong> {inline(tp['prereqs'])}</p><p><strong>The idea:</strong> {inline(tp['idea'])}</p><p><strong>Walkthrough</strong></p><ol>")
        parts += [f"<li>{inline(s)}</li>" for s in tp["steps"]]
        parts.append("</ol>")
        if tp["code"]:
            parts.append(f"<pre>{html.escape(tp['code'])}</pre>")
        parts.append(f"<p><strong>Remember:</strong> {inline(tp['remember'])}</p><p><strong>Quick check:</strong> {inline(tp['check'])}</p></div>")
    parts.append("<h2>Glossary</h2><table>")
    for g in p["glossary"]:
        parts.append(f"<tr><td><strong>{inline(g['term'])}</strong></td><td>{inline(g['def'])}</td></tr>")
    parts.append("</table></body></html>")
    return "".join(parts)


def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def main() -> None:
    no_pdf = "--no-pdf" in sys.argv
    modules = [parse(p) for p in sorted(CONTENT.glob("module-*.md"))]
    SITE.mkdir(exist_ok=True)
    primer = parse_primer(CONTENT / "primer.md")
    (SITE / "data.js").write_text(
        "window.MODULES = " + json.dumps(modules, indent=1, ensure_ascii=False) + ";\n"
        + "window.PRIMER = " + json.dumps(primer, indent=1, ensure_ascii=False) + ";\n", encoding="utf-8"
    )
    print(f"data.js written ({len(modules)} modules)")
    if no_pdf:
        return
    chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    if not chrome:
        sys.exit("No Chrome/Chromium found for PDF rendering")
    PDF.mkdir(exist_ok=True)
    tmp = ROOT / ".tmp-html"
    tmp.mkdir(exist_ok=True)
    (SITE / "pdf").mkdir(exist_ok=True)
    for mod in modules:
        name = f"module-{mod['id']}-{slug(mod['title'])}"
        h = tmp / f"{name}.html"
        h.write_text(module_html(mod), encoding="utf-8")
        out = PDF / f"{name}.pdf"
        subprocess.run(
            [chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
             f"--print-to-pdf={out}", h.as_uri()],
            check=True, capture_output=True, timeout=90,
        )
        shutil.copy(out, SITE / "pdf" / out.name)
        print("PDF", out.name, out.stat().st_size, "bytes")
    gh = tmp / "revision-guide.html"
    gh.write_text(primer_html(primer), encoding="utf-8")
    gout = PDF / "revision-guide.pdf"
    subprocess.run([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={gout}", gh.as_uri()], check=True, capture_output=True, timeout=90)
    shutil.copy(gout, SITE / "pdf" / gout.name)
    print("PDF", gout.name, gout.stat().st_size, "bytes")
    shutil.rmtree(tmp)
    # tell the app the PDF file names
    names = {m["id"]: f"pdf/module-{m['id']}-{slug(m['title'])}.pdf" for m in modules}
    names["guide"] = "pdf/revision-guide.pdf"
    with open(SITE / "data.js", "a", encoding="utf-8") as f:
        f.write("window.PDFS = " + json.dumps(names) + ";\n")


if __name__ == "__main__":
    main()
