// Builds pdf/basics-lessons.pdf and pdf/langchain-langgraph-notes.pdf from docs/basics.js
const fs = require("fs"), path = require("path"), cp = require("child_process"), os = require("os");
global.window = {}; eval(fs.readFileSync(path.join(__dirname, "../docs/basics.js"), "utf8"));
const L = window.BASICS;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const CSS = `body{font:11pt/1.55 Georgia,serif;color:#1c2430;margin:0}h1{font:700 22pt system-ui,sans-serif;margin:0 0 4pt}
h2{font:700 13pt system-ui,sans-serif;margin:16pt 0 4pt;color:#2b46b0}.sum{color:#5b6574;margin:0 0 10pt}
.cover{page-break-after:always;padding-top:120pt}.cover h1{font-size:30pt}.lesson{page-break-before:always}
pre{background:#f3f5fa;border:1px solid #dfe4ee;border-radius:6pt;padding:8pt;font:8.5pt/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap;word-break:break-word}
ul{margin:4pt 0 8pt 16pt;padding:0}li{margin:3pt 0}.box{border-left:3pt solid #3b5bdb;background:#eef2ff;padding:6pt 10pt;margin:8pt 0}
.box.f{border-color:#c77d0a;background:#fdf3e1}.q{margin:6pt 0}.q b{display:block}.src{font-size:9pt;color:#5b6574}`;
function lesson(l, first) {
  let h = `<section class="${first ? "" : "lesson"}"><h1>${l.id}. ${esc(l.title)}</h1><p class="sum">${esc(l.summary)} About ${l.minutes} minutes.</p>`;
  for (const b of l.blocks) {
    if (b.h) h += `<h2>${esc(b.h)}</h2>`;
    else if (b.p) h += `<p>${esc(b.p)}</p>`;
    else if (b.list) h += `<ul>${b.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    else if (b.code) h += `<pre>${esc(b.code)}</pre>`;
    else if (b.tip) h += `<div class="box"><b>Remember. </b>${esc(b.tip)}</div>`;
    else if (b.fail) h += `<div class="box f"><b>In production. </b>${esc(b.fail)}</div>`;
  }
  h += `<h2>Check yourself</h2>` + l.check.map((c, i) => `<div class="q"><b>${i + 1}. ${esc(c.q)}</b>${esc(c.a)}</div>`).join("");
  return h + `</section>`;
}
function page(body) { return `<!doctype html><meta charset="utf-8"><style>@page{size:A4;margin:18mm}${CSS}</style>${body}`; }
function pdf(html, out) {
  const f = path.join(os.tmpdir(), "bp-" + process.pid + ".html"); fs.writeFileSync(f, html);
  cp.execFileSync("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf=" + out, "file://" + f], { stdio: "ignore" });
  fs.mkdirSync(path.dirname(path.join(__dirname, "../docs/pdf", path.basename(out))), { recursive: true });
  fs.copyFileSync(out, path.join(__dirname, "../docs/pdf", path.basename(out)));
  console.log(out, fs.statSync(out).size);
}
const root = path.join(__dirname, "../pdf");
pdf(page(`<div class="cover"><h1>FDE Journey: the basics</h1><p class="sum">Nine in-depth lessons, from what an LLM is to LangChain and LangGraph.</p><ul>${L.map(l => `<li>${l.id}. ${esc(l.title)}</li>`).join("")}</ul></div>` + L.map(l => lesson(l, false)).join("")), path.join(root, "basics-lessons.pdf"));
const lg = L.filter(l => l.id === 9)[0];
const sources = ["https://docs.langchain.com/oss/python/releases-v1", "https://docs.langchain.com/oss/python/releases/langgraph-v1", "https://docs.langchain.com/oss/python/langgraph/interrupts", "https://docs.langchain.com/oss/langgraph/checkpointers", "https://docs.langchain.com/oss/python/langgraph/durable-execution", "https://www.langchain.com/blog/langchain-langgraph-1dot0"];
pdf(page(lesson(lg, true) + `<h2>Sources</h2><p class="src">${sources.map(esc).join("<br>")}</p>`), path.join(root, "langchain-langgraph-notes.pdf"));
