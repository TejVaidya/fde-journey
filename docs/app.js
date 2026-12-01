"use strict";
(function () {
  var MODS = window.MODULES || [];
  var PDFS = window.PDFS || {};
  var BASICS = window.BASICS || [];
  var PRIMER = window.PRIMER || { background: [], topics: [], glossary: [] };
  var KEY = "fde-journey-v1";
  var INTERVALS = [0, 1, 2, 4, 8, 16]; // days per Leitner box
  var DOD = [
    "One-page design doc written before code",
    "README with run steps",
    "At least one test or eval",
    "3-minute demo recording",
    "\"What I would change for a real customer\" note"
  ];
  var TOTAL_WEEKS = 21;
  var SYLLABUS = [
    ["AI Architect and FDE skills, with a roadmap", 1], ["Claude Code and the Agentic Development Lifecycle (ADLC)", 1],
    ["Harness Engineering: LangChain, Deep Agents, Claude Agent SDK", 2], ["Choosing frontier, open-source and local LLMs", 2],
    ["Evals and observability in Langfuse", 3], ["Long-term memory: Agentic RAG over MCP with vector stores", 3],
    ["LangGraph durable state, crash recovery, human in the loop", 4], ["Agent swarms, LLM as a judge, recursive self-improvement", 4],
    ["Security: prompt injection, the lethal trifecta, guardrails, AI gateways", 5], ["Data and integration architecture: context layer, MCP gateway", 5],
    ["Deploy on AWS Bedrock AgentCore: Runtime, Gateway, Policy, Memory", 6], ["Leading client work: discovery, metrics, governance, responsible AI, handover", 6]
  ];

  // ---------- state ----------
  function load() {
    try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); }
    catch (e) { return blank(); }
  }
  function blank() {
    return { start: "2026-12-01", checks: {}, answers: {}, cards: {}, weeks: {}, reviews: [],
      notes: {}, flags: {}, custom: [], log: {}, basics: {}, quick: [] };
  }
  var S = load();
  var memoryOnly = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { memoryOnly = true; }
  }

  // ---------- helpers ----------
  function h(tag, attrs) {
    var el = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (k === "class") el.className = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "style") el.setAttribute("style", v);
      else if (v === true) el.setAttribute(k, "");
      else if (v !== false && v != null) el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else if (typeof c === "string" || typeof c === "number") el.appendChild(document.createTextNode(String(c)));
    else el.appendChild(c);
  }
  // text with clickable URLs (safe: built from nodes, no innerHTML)
  function rich(text) {
    var frag = document.createDocumentFragment();
    var re = /(https?:\/\/[^\s)]+[^\s).,])/g, last = 0, m;
    while ((m = re.exec(text))) {
      frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      frag.appendChild(h("a", { href: m[1], target: "_blank", rel: "noopener" }, m[1]));
      last = m.index + m[1].length;
    }
    frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }
  function today() { return new Date().toISOString().slice(0, 10); }
  function addDays(d, n) { var t = new Date(d + "T00:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
  function currentWeek() {
    var ms = new Date(today() + "T00:00:00Z") - new Date(S.start + "T00:00:00Z");
    return Math.floor(ms / 604800000) + 1;
  }
  function pct(n) { return Math.round(n * 100); }

  // ---------- derived data ----------
  function cardsOf(m) {
    var base = m.concepts.map(function (c, i) { return { id: "m" + m.id + ".c" + i, mod: m.id, front: c.term, back: c.desc }; });
    var mine = (S.custom || []).filter(function (c) { return c.mod === m.id; })
      .map(function (c) { return { id: c.id, mod: m.id, front: c.front, back: c.back, custom: true }; });
    return base.concat(mine);
  }
  function logToday(key, n) {
    S.log = S.log || {};
    var d = S.log[today()] = S.log[today()] || { reviewed: 0 };
    d[key] = (d[key] || 0) + (n || 1);
  }
  function streak() {
    var n = 0, d = today();
    if (!(S.log && S.log[d] && S.log[d].reviewed)) d = addDays(d, -1); // today may still be empty
    while (S.log && S.log[d] && S.log[d].reviewed) { n++; d = addDays(d, -1); }
    return n;
  }
  function currentModule() {
    var wk = currentWeek();
    var inWeek = MODS.filter(function (m) { var r = m.weeks.match(/(\d+)-(\d+)/); return r && wk >= +r[1] && wk <= +r[2]; })[0];
    return inWeek || MODS.filter(function (m) { return !modStats(m).gate; })[0] || MODS[0];
  }
  function allCards() { return MODS.reduce(function (a, m) { return a.concat(cardsOf(m)); }, []); }
  function isDue(c) { var st = S.cards[c.id]; return !st || st.due <= today(); }
  function dueCards() { return allCards().filter(isDue); }
  function modStats(m) {
    var dod = DOD.filter(function (_, i) { return S.checks["m" + m.id + ".dod" + i]; }).length;
    var solid = m.questions.filter(function (_, i) { var a = S.answers["m" + m.id + ".q" + i]; return a && a.rating === "solid"; }).length;
    var cs = cardsOf(m), learned = cs.filter(function (c) { var s = S.cards[c.id]; return s && s.box >= 3; }).length;
    var lab = S.checks["m" + m.id + ".lab"] ? 1 : 0;
    var total = (dod / DOD.length + solid / m.questions.length + learned / cs.length + lab) / 4;
    return { dod: dod, solid: solid, qn: m.questions.length, learned: learned, cn: cs.length, lab: lab, total: total,
      gate: solid / m.questions.length >= 0.8 };
  }
  function overall() { return MODS.length ? MODS.reduce(function (a, m) { return a + modStats(m).total; }, 0) / MODS.length : 0; }
  function refreshChrome() {
    var o = overall();
    document.getElementById("overallbar").style.setProperty("--p", pct(o) + "%");
    document.getElementById("overalltxt").textContent = pct(o) + "%";
    var n = dueCards().length, b = document.getElementById("due");
    b.textContent = n ? String(n) : "";
  }

  // ---------- views ----------
  var app = document.getElementById("app");

  function viewHome() {
    var wk = currentWeek();
    var nextMod = MODS.filter(function (m) { return !modStats(m).gate; })[0];
    var root = h("div", {},
      h("h1", {}, "From backend engineer to Forward Deployed Engineer"),
      h("p", { class: "lead" }, "Six modules covering the 12 course topics over 19 weeks, with weeks 20 and 21 held for exam prep. Learn, note, recall, build, review, every week. Tick things off as you go and the bars fill in."),
      h("div", { class: "card" },
        h("strong", {}, wk < 1 ? "Your plan starts on " + S.start + "." : wk > TOTAL_WEEKS ? "You are past week 18. Time to book the exam." : "This is week " + wk + " of " + TOTAL_WEEKS + "."),
        " ",
        nextMod ? h("span", { class: "muted" }, "Next up: ", h("a", { href: "#/module/" + nextMod.id }, "Module " + nextMod.id + ", " + nextMod.title)) : "All six exit gates passed.",
        dueCards().length ? h("div", { style: "margin-top:8px" }, h("a", { class: "btn primary", href: "#/review" }, "Review " + dueCards().length + " due cards")) : null
      ),
      h("h2", {}, "Modules"),
      h("div", { class: "grid" }, MODS.map(function (m) {
        var s = modStats(m);
        return h("a", { class: "card mod", href: "#/module/" + m.id },
          h("div", { class: "wk" }, m.weeks),
          h("h3", {}, m.id + ". " + m.title),
          h("p", {}, m.outcome),
          h("div", { class: "bar", style: "--p:" + pct(s.total) + "%" }, h("i")),
          h("div", { class: "meta" },
            h("span", {}, "Self-test " + s.solid + "/" + s.qn),
            h("span", {}, "Cards " + s.learned + "/" + s.cn),
            h("span", {}, "Lab " + s.dod + "/" + DOD.length),
            s.gate ? h("span", { class: "pill ok" }, "Gate passed") : null));
      })),
      h("h2", {}, "Course map"),
      h("p", { class: "muted" }, "Every topic in the course syllabus and the module that covers it."),
      h("table", {}, h("thead", {}, h("tr", {}, ["#", "Topic", "Module"].map(function (t) { return h("th", {}, t); }))),
        h("tbody", {}, SYLLABUS.map(function (r, i) {
          return h("tr", {}, h("td", {}, String(i + 1)), h("td", {}, r[0]), h("td", {}, h("a", { href: "#/module/" + r[1] }, "Module " + r[1])));
        }))),
      h("div", { class: "card" }, h("strong", {}, "Pacing. "), "The Udemy course is built as a 3-week sprint. If you can study full time, work through its sections in order and use these modules as the checklist, which takes roughly 5 to 6 weeks with the extra labs, exit tests and flashcards. At 8 to 10 hours a week, follow the 19-week plan below."),
      h("h2", {}, "Week tracker"),
      h("p", { class: "muted" }, "Click a week when you have kept the rhythm. Week 3 is deliberately light, and weeks 20 and 21 are for exam prep."),
      h("div", { class: "weeks" }, Array.apply(null, Array(TOTAL_WEEKS)).map(function (_, i) {
        var n = i + 1, mod = MODS.filter(function (m) { var r = m.weeks.match(/(\d+)-(\d+)/); return r && n >= +r[1] && n <= +r[2]; })[0];
        var b = h("button", { class: "wkb" + (S.weeks[n] ? " done" : "") + (n === wk ? " now" : ""), "aria-pressed": S.weeks[n] ? "true" : "false", onclick: function () {
          S.weeks[n] = !S.weeks[n]; save(); render();
        } }, "W" + n, h("small", {}, mod ? "M" + mod.id : "Exam"));
        return b;
      })),
      h("div", { class: "card" }, h("strong", {}, "Credential checkpoint. "),
        "Finish the Udemy course for its certificate of completion, and take the free Anthropic Academy certificates along the way. In weeks 20 and 21 sit one proctored exam: Claude Certified Architect: Foundations if you work at a Claude Partner Network organisation, otherwise the Databricks Generative AI Engineer Associate. Confirm fees and eligibility on each provider's page.")
    );
    return root;
  }

  function viewToday() {
    var wk = currentWeek(), cm = currentModule(), due = dueCards().length;
    var day = new Date().getDay(); // 0 Sun
    var plan = {
      1: ["Learn", "90 minutes on this module's assigned course sections. Write raw bullets."],
      3: ["Learn", "90 minutes on this module's assigned course sections. Write raw bullets."],
      2: ["Notes", "45 minutes: turn your bullets into notes and add up to 10 cards."],
      4: ["Notes", "45 minutes: turn your bullets into notes and add up to 10 cards."],
      5: ["Catch up", "Clear the review queue, finish any notes, and sketch the lab's design doc."],
      6: ["Lab", "3 to 4 hours. Design doc first, then build. Commit to the repo."],
      0: ["Weekly review", "30 minutes: what did I ship, what could I not explain, what changes next week?"]
    }[day];
    var s = cm ? modStats(cm) : null, days = [], mx = 1;
    for (var i = 6; i >= 0; i--) { var dd = addDays(today(), -i), n = (S.log[dd] && S.log[dd].reviewed) || 0; mx = Math.max(mx, n); days.push([dd, n]); }
    var reviewedToday = (S.log[today()] && S.log[today()].reviewed) || 0;
    var mastered = allCards().filter(function (c) { var st = S.cards[c.id]; return st && st.box >= 3; }).length;
    function stat(v, l) { return h("div", { class: "stat" }, h("div", { class: "v" }, String(v)), h("div", { class: "l" }, l)); }
    return h("div", {},
      h("h1", {}, wk < 1 ? "Your plan starts on " + S.start : wk > TOTAL_WEEKS ? "Plan complete. Book the exam." : "Week " + wk + " of " + TOTAL_WEEKS),
      h("p", { class: "lead" }, "Here is what to do today."),
      !BASICS.every(function (l) { return S.basics[l.id]; }) ? h("div", { class: "card start" }, h("strong", {}, "New to this? "), "Study the basics in depth first: nine plain-language lessons, one per sitting. ",
        h("a", { class: "btn primary", href: "#/basics" }, "Learn the basics")) : null,
      h("div", { class: "stats" }, stat(due, "cards due"), stat(streak(), "day streak"), stat(reviewedToday, "reviewed today"), stat(mastered, "cards mastered"), stat(pct(overall()) + "%", "overall")),
      h("div", { class: "card" }, h("h3", {}, "1. Daily review (10 to 15 minutes)"),
        due ? h("p", {}, "You have " + due + " cards due. Do them first.") : h("p", {}, "Nothing due. Nice. Cram mode is there if you want extra practice."),
        h("div", { class: "row", style: "justify-content:flex-start" },
          due ? h("a", { class: "btn primary", href: "#/review" }, "Start review") : null,
          h("a", { class: "btn", href: "#/review/cram" }, "Cram mode"))),
      h("div", { class: "card" }, h("h3", {}, "2. Today's session: " + plan[0]), h("p", {}, plan[1]),
        cm ? h("div", { class: "row", style: "justify-content:flex-start" },
          h("a", { class: "btn", href: "#/module/" + cm.id + (day === 6 ? "/lab" : day === 2 || day === 4 ? "/notes" : "/notes") }, "Open Module " + cm.id),
          h("a", { class: "btn", href: "#/module/" + cm.id + "/test" }, "Self-test"),
          day === 0 ? h("a", { class: "btn primary", href: "#/weekly" }, "Weekly review") : null) : null),
      cm ? h("div", { class: "card" }, h("h3", {}, "Current module"),
        h("p", {}, h("strong", {}, "Module " + cm.id + ": " + cm.title), " (" + cm.weeks.replace("-", " to ") + ")"),
        h("div", { class: "bar", style: "--p:" + pct(s.total) + "%" }, h("i")),
        h("div", { class: "meta" }, h("span", {}, "Self-test " + s.solid + "/" + s.qn), h("span", {}, "Cards " + s.learned + "/" + s.cn), h("span", {}, "Lab " + s.dod + "/" + DOD.length),
          s.gate ? h("span", { class: "pill ok" }, "Gate passed") : null)) : null,
      h("h2", {}, "Last 7 days"),
      h("div", { class: "spark", role: "img", "aria-label": "Cards reviewed per day over the last 7 days" }, days.map(function (x) {
        return h("div", { class: "sp" }, h("div", { class: "sb", style: "height:" + Math.max(3, Math.round(x[1] / mx * 60)) + "px", title: x[0] + ": " + x[1] }), h("small", {}, x[0].slice(8) + "/" + x[0].slice(5, 7)), h("small", {}, String(x[1])));
      })),
      h("p", { class: "muted" }, "Search anything with the box at the top, or press / to jump to it."));
  }

  // ---------- basics: in-depth lessons ----------
  function viewBasics() {
    var done = BASICS.filter(function (l) { return S.basics[l.id]; }).length;
    var next = BASICS.filter(function (l) { return !S.basics[l.id]; })[0];
    return h("div", {},
      h("h1", {}, "Learn the basics"),
      h("p", { class: "lead" }, "Nine short lessons that build one idea on top of the next, from what an LLM is to shipping an agent. No prior AI knowledge needed. Do one lesson per sitting, in order."),
      h("div", { class: "card" }, h("strong", {}, done + " of " + BASICS.length + " lessons done. "),
        next ? h("a", { class: "btn primary", href: "#/basics/" + next.id }, done ? "Continue: " + next.title : "Start lesson 1") : "All basics finished. Move on to Module 1."),
      BASICS.map(function (l) {
        return h("a", { class: "card mod", href: "#/basics/" + l.id },
          h("div", { class: "wk" }, "Lesson " + l.id + " · about " + l.minutes + " minutes"),
          h("h3", {}, (S.basics[l.id] ? "✓ " : "") + l.title),
          h("p", {}, l.summary));
      }),
      h("div", { class: "row", style: "justify-content:flex-start" }, h("a", { class: "btn", href: "pdf/basics-lessons.pdf", download: true }, "Download all lessons as PDF")),
      h("p", { class: "muted" }, "Each lesson ends with questions to answer out loud. When you can, tick the lesson as done."));
  }

  function viewLesson(id) {
    var i = BASICS.map(function (l) { return l.id; }).indexOf(id), l = BASICS[i];
    if (!l) return h("p", {}, "Lesson not found. ", h("a", { href: "#/basics" }, "Back to the basics"));
    var prev = BASICS[i - 1], nxt = BASICS[i + 1];
    var blocks = l.blocks.map(function (b) {
      if (b.h) return h("h2", {}, b.h);
      if (b.p) return h("p", { class: "ls" }, b.p);
      if (b.list) return h("ul", { class: "clean ls" }, b.list.map(function (x) { return h("li", {}, x); }));
      if (b.code) return h("pre", {}, b.code);
      if (b.tip) return h("div", { class: "callout tip" }, h("strong", {}, "Remember. "), b.tip);
      if (b.fail) return h("div", { class: "callout fail" }, h("strong", {}, "In production. "), b.fail);
      return null;
    });
    return h("div", { class: "lesson" },
      h("div", { class: "muted" }, h("a", { href: "#/basics" }, "Basics"), " / Lesson " + l.id + " of " + BASICS.length),
      h("h1", {}, l.title),
      h("p", { class: "lead" }, l.summary + " About " + l.minutes + " minutes."),
      l.pdf ? h("div", { class: "row", style: "justify-content:flex-start" }, h("a", { class: "btn", href: l.pdf, download: true }, "Download these notes as PDF")) : null,
      blocks,
      h("h2", {}, "Check yourself"),
      h("p", { class: "muted" }, "Answer each one out loud first, then open it to compare."),
      l.check.map(function (c, n) { return h("details", { class: "card" }, h("summary", {}, (n + 1) + ". " + c.q), h("p", {}, c.a)); }),
      h("label", { class: "chk" }, h("input", { type: "checkbox", checked: !!S.basics[l.id], onchange: function (e) {
        if (e.target.checked) S.basics[l.id] = true; else delete S.basics[l.id]; save(); render(true);
      } }), "I can explain this lesson in my own words"),
      h("div", { class: "row", style: "justify-content:space-between" },
        prev ? h("a", { class: "btn", href: "#/basics/" + prev.id }, "← " + prev.title) : h("span"),
        nxt ? h("a", { class: "btn primary", href: "#/basics/" + nxt.id }, "Next: " + nxt.title + " →")
            : h("a", { class: "btn primary", href: "#/module/1" }, "Start Module 1 →")),
      h("p", { class: "muted" }, "Where this goes next: " + l.next + " of the course."));
  }

  // ---------- file storage (IndexedDB, on this device only) ----------
  var DBNAME = "fde-journey-files", dbp = null;
  function hasDB() { try { return !!window.indexedDB; } catch (e) { return false; } }
  function db() {
    if (!dbp) dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(DBNAME, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("files", { keyPath: "id" }); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function tx(mode, fn) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction("files", mode), st = t.objectStore("files"), out = fn(st);
        t.oncomplete = function () { res(out && out.result !== undefined ? out.result : undefined); };
        t.onerror = t.onabort = function () { rej(t.error || new Error("storage failed")); };
      });
    });
  }
  function filePut(rec) { return tx("readwrite", function (s) { return s.put(rec); }); }
  function fileAll() { return tx("readonly", function (s) { return s.getAll(); }); }
  function fileDel(id) { return tx("readwrite", function (s) { return s.delete(id); }); }
  function fileGet(id) { return tx("readonly", function (s) { return s.get(id); }); }
  function fmtSize(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
  function extOf(name) { var m = /\.([a-z0-9]+)$/i.exec(name); return m ? m[1].toUpperCase() : "FILE"; }

  var BUILTIN_PDFS = function () {
    var rows = MODS.map(function (m) { return PDFS[m.id] ? { title: "Module " + m.id + ": " + m.title, sub: m.weeks.replace("-", " to "), href: PDFS[m.id] } : null; }).filter(Boolean);
    if (PDFS.guide) rows.push({ title: "Revision guide: background and the 12 topics", sub: "About 10 pages", href: PDFS.guide });
    rows.push({ title: "The basics: all nine lessons", sub: "About 20 pages", href: "pdf/basics-lessons.pdf" });
    rows.push({ title: "LangChain and LangGraph notes", sub: "3 pages, with sources", href: "pdf/langchain-langgraph-notes.pdf" });
    return rows;
  };

  function viewNotes() {
    var status = h("p", { class: "muted", role: "status" }, "");
    // --- 1. built-in PDFs ---
    var pdfs = h("div", { class: "grid" }, BUILTIN_PDFS().map(function (p) {
      return h("div", { class: "card" }, h("strong", {}, p.title), h("div", { class: "muted" }, p.sub),
        h("div", { class: "row", style: "justify-content:flex-start" },
          h("a", { class: "btn", href: p.href, target: "_blank", rel: "noopener" }, "Open"),
          h("a", { class: "btn", href: p.href, download: true }, "Download")));
    }));

    // --- 2. my files (any format) ---
    var fileList = h("div", {});
    var fileIn = h("input", { type: "file", multiple: true, "aria-label": "Add files" });
    function drawFiles() {
      if (!hasDB()) { fileList.replaceChildren(h("p", { class: "muted" }, "This browser does not allow file storage here, so uploads are unavailable. Quick notes and links below still work.")); return; }
      fileAll().then(function (rows) {
        rows.sort(function (x, y) { return y.added - x.added; });
        fileList.replaceChildren(h("div", {}, rows.length ? rows.map(function (f) {
          return h("div", { class: "card file" },
            h("div", {}, h("span", { class: "pill" }, extOf(f.name)), " ", h("strong", {}, f.name), " ", h("span", { class: "muted" }, fmtSize(f.size) + " · added " + new Date(f.added).toISOString().slice(0, 10))),
            h("div", { class: "row", style: "justify-content:flex-start" },
              h("button", { onclick: function () {
                fileGet(f.id).then(function (r) { var u = URL.createObjectURL(r.blob); window.open(u, "_blank"); }, function () { status.textContent = "Could not open that file."; });
              } }, "Open"),
              h("button", { onclick: function () {
                fileGet(f.id).then(function (r) {
                  var a = h("a", { href: URL.createObjectURL(r.blob), download: f.name }); document.body.appendChild(a); a.click(); a.remove();
                }, function () { status.textContent = "Could not download that file."; });
              } }, "Download"),
              h("button", { class: "bad", onclick: function () { fileDel(f.id).then(drawFiles, function () { status.textContent = "Could not delete that file."; }); } }, "Delete")));
        }) : h("p", { class: "muted" }, "No files yet. Add PDFs, Word files, images, slides, anything.")));
      }, function () { fileList.replaceChildren(h("p", { class: "muted" }, "Could not read stored files in this browser.")); });
    }
    fileIn.addEventListener("change", function () {
      var files = Array.prototype.slice.call(fileIn.files || []);
      if (!files.length) return;
      status.textContent = "Saving " + files.length + (files.length === 1 ? " file" : " files") + "…";
      Promise.all(files.map(function (f) {
        return filePut({ id: "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: f.name, type: f.type, size: f.size, added: Date.now(), blob: f });
      })).then(function () {
        status.textContent = "Saved. Files stay on this device only.";
        try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* optional */ }
        fileIn.value = ""; drawFiles();
      }, function () { status.textContent = "Could not save. The browser may be out of storage space."; });
    });

    // --- 3. quick notes and links ---
    var qt = h("input", { type: "text", "aria-label": "Note title", placeholder: "Title (optional)" });
    var qb = h("textarea", { "aria-label": "Note text or link", placeholder: "Write a note, or paste a link. Links become clickable." });
    function quickCards() {
      return S.quick.map(function (n) {
        return h("div", { class: "card" },
          n.title ? h("strong", {}, n.title) : null,
          h("p", { style: "white-space:pre-wrap;margin:6px 0" }, rich(n.text)),
          h("div", { class: "muted" }, n.date),
          h("button", { onclick: function () { S.quick = S.quick.filter(function (x) { return x.id !== n.id; }); save(); render(true); } }, "Delete"));
      });
    }

    // --- 4. concept notes ---
    var items = [];
    MODS.forEach(function (m) {
      m.concepts.forEach(function (c, i) { var k = "m" + m.id + ".c" + i; if (S.notes[k]) items.push({ mod: m, label: c.term, text: S.notes[k] }); });
      if (S.notes["m" + m.id + ".free"]) items.push({ mod: m, label: "Module notes", text: S.notes["m" + m.id + ".free"] });
    });
    var copyMsg = h("span", { class: "muted", role: "status" }, "");
    drawFiles();
    return h("div", {},
      h("h1", {}, "Notes"),
      h("p", { class: "lead" }, "Everything to read and keep in one place: the study PDFs, your own files in any format, quick notes and links, and the notes you wrote under concepts."),
      h("h2", {}, "Study PDFs"), pdfs,
      h("h2", {}, "My files"),
      h("p", { class: "muted" }, "Add any file: PDFs, Word or slide files, images, text. They are stored in this browser on this device only, and are not part of the Data backup, so keep your originals."),
      fileIn, status, fileList,
      h("h2", {}, "Quick notes and links"),
      h("div", { class: "card" }, qt, h("div", { style: "margin-top:8px" }, qb),
        h("div", { class: "row", style: "justify-content:flex-start" }, h("button", { class: "primary", onclick: function () {
          if (!qb.value.trim() && !qt.value.trim()) return;
          S.quick.unshift({ id: "n" + Date.now().toString(36), title: qt.value.trim(), text: qb.value.trim(), date: today() }); save(); render(true);
        } }, "Save note"))),
      quickCards(),
      h("h2", {}, "Notes under concepts"),
      h("p", { class: "muted" }, "Written in each module's Notes tab, under the concept."),
      items.length ? h("div", { class: "row", style: "justify-content:flex-start" }, h("button", { onclick: function () {
        var text = items.map(function (x) { return "# Module " + x.mod.id + ": " + x.label + "\n" + x.text; }).join("\n\n");
        try { navigator.clipboard.writeText(text).then(function () { copyMsg.textContent = "Copied as text."; }, function () { copyMsg.textContent = "Copy was blocked here."; }); }
        catch (e) { copyMsg.textContent = "Copy was blocked here."; }
      } }, "Copy all as text"), copyMsg) : h("div", { class: "card" }, "None yet. Open a module's Notes tab and use Add my note under any concept."),
      items.map(function (x) {
        return h("div", { class: "card" }, h("div", { class: "muted" }, h("a", { href: "#/module/" + x.mod.id + "/notes" }, "Module " + x.mod.id), " / " + x.label), h("p", { style: "white-space:pre-wrap;margin:6px 0 0" }, x.text));
      }));
  }

  // ---------- search ----------
  function searchIndex() {
    var ix = [];
    MODS.forEach(function (m) {
      var base = "#/module/" + m.id;
      m.concepts.forEach(function (c) { ix.push({ kind: "Concept", where: "Module " + m.id, title: c.term, text: c.desc, href: base + "/notes" }); });
      m.failures.forEach(function (f) { ix.push({ kind: "Failure mode", where: "Module " + m.id, title: "", text: f, href: base + "/notes" }); });
      m.resources.forEach(function (r) { ix.push({ kind: "Resource", where: "Module " + m.id, title: "", text: r, href: base + "/notes" }); });
      m.questions.forEach(function (q) { ix.push({ kind: "Self-test", where: "Module " + m.id, title: "", text: q, href: base + "/test" }); });
      if (m.labText) ix.push({ kind: "Lab", where: "Module " + m.id, title: "", text: m.labText, href: base + "/lab" });
    });
    BASICS.forEach(function (l) {
      var text = l.blocks.map(function (b) { return b.p || b.tip || b.fail || (b.list || []).join(" ") || ""; }).join(" ");
      ix.push({ kind: "Basics lesson", where: "Lesson " + l.id, title: l.title, text: l.summary + " " + text, href: "#/basics/" + l.id });
    });
    PRIMER.topics.forEach(function (t) { ix.push({ kind: "Walkthrough", where: "Topic " + t.n, title: t.title, text: [t.idea, t.remember, t.check].concat(t.steps).join(" "), href: "#/guide/" + encodeURIComponent(t.title) }); });
    PRIMER.glossary.forEach(function (g) { ix.push({ kind: "Glossary", where: "Guide", title: g.term, text: g.def, href: "#/guide/" + encodeURIComponent(g.term) }); });
    PRIMER.background.forEach(function (b) { ix.push({ kind: "Background", where: "Guide", title: b.area, text: b.text, href: "#/guide/" + encodeURIComponent(b.area) }); });
    Object.keys(S.notes).forEach(function (k) {
      var mm = k.match(/^m(\d+)\./); if (mm) ix.push({ kind: "My note", where: "Module " + mm[1], title: "", text: S.notes[k], href: "#/module/" + mm[1] + "/notes" });
    });
    (S.quick || []).forEach(function (n) { ix.push({ kind: "Quick note", where: n.date, title: n.title, text: n.text, href: "#/notes" }); });
    (S.custom || []).forEach(function (c) { ix.push({ kind: "My card", where: "Module " + c.mod, title: c.front, text: c.back, href: "#/module/" + c.mod + "/cards" }); });
    return ix;
  }
  function snippet(text, q) {
    var i = text.toLowerCase().indexOf(q), start = Math.max(0, i - 50), end = Math.min(text.length, i + q.length + 90);
    return h("span", {}, start > 0 ? "…" : "", text.slice(start, i), h("mark", {}, text.slice(i, i + q.length)), text.slice(i + q.length, end), end < text.length ? "…" : "");
  }
  function viewSearch(initial) {
    var input = h("input", { type: "search", "aria-label": "Search everything", placeholder: "Search concepts, guide, glossary, your notes", value: initial || "" });
    var out = h("div", {}), ix = searchIndex();
    function draw() {
      var q = input.value.trim().toLowerCase();
      if (q.length < 2) { out.replaceChildren(h("p", { class: "muted" }, "Type at least two letters.")); return; }
      var hits = ix.filter(function (x) { return (x.title + " " + x.text).toLowerCase().indexOf(q) >= 0; });
      out.replaceChildren(h("div", {},
        h("p", { class: "muted", role: "status" }, hits.length + (hits.length === 1 ? " result" : " results")),
        hits.slice(0, 60).map(function (x) {
          var inTitle = x.title.toLowerCase().indexOf(q) >= 0;
          return h("div", { class: "card hit" },
            h("div", { class: "muted" }, h("span", { class: "pill" }, x.kind), " " + x.where),
            h("a", { href: x.href }, x.title || x.kind),
            h("div", {}, inTitle && x.text.toLowerCase().indexOf(q) < 0 ? x.text.slice(0, 140) : snippet(x.text, q)));
        })));
    }
    input.addEventListener("input", draw);
    draw();
    return h("div", {}, h("h1", {}, "Search"), input, out);
  }

  function viewSystem() {
    return h("div", {},
      h("h1", {}, "Study system"),
      h("p", { class: "lead" }, "One loop, repeated weekly: learn, note, recall, build, review. About 8 to 9 hours. The lab is the part you never skip."),
      h("table", {}, h("thead", {}, h("tr", {}, ["Slot", "Time", "Activity", "Output"].map(function (t) { return h("th", {}, t); }))),
        h("tbody", {}, [
          ["Mon, Wed", "90 min each", "Learn: only the module's assigned course and docs", "Raw bullets"],
          ["Tue, Thu", "45 min each", "Turn bullets into notes with the template", "Up to 10 flashcards"],
          ["Daily", "10 to 15 min", "Spaced repetition (the Review tab)", "Cards cleared"],
          ["Sat", "3 to 4 h", "Lab: one-page design doc first, then build", "Commit to the repo"],
          ["Sun", "30 min", "Weekly review", "Next week's plan"]
        ].map(function (r) { return h("tr", {}, r.map(function (c) { return h("td", {}, c); })); }))),
      h("h2", {}, "Note template"),
      h("p", {}, "Every concept gets one note in this shape. The failure line is the FDE habit: customers care what breaks."),
      h("pre", {}, "# Concept: <name>\nOne line: what it is, in plain words\nWhy a customer cares: the business outcome it moves\nHow it fails in production: 2-3 concrete failure modes\nMinimal code or config: the smallest working example\nTrade-off vs the alternative: when I would not use it\nInterview question + my 60-second answer:"),
      h("h2", {}, "Rules that keep it honest"),
      h("ol", { class: "clean" },
        h("li", {}, h("strong", {}, "Lab definition of done: "), "design doc before code, README with run steps, at least one test or eval, a 3-minute demo recording, and a short note on what you would change for a real customer."),
        h("li", {}, h("strong", {}, "Cards: "), "at most 20 new per week. Add scenario cards (\"customer says X, what do you check first?\") as well as definitions."),
        h("li", {}, h("strong", {}, "Exit gate per module: "), "80% of the self-test answered solidly without notes, plus a 5-minute teach-back. If you miss it, spend one extra weekend on the weak area."),
        h("li", {}, h("strong", {}, "Falling behind: "), "cut reading, never the lab. If two weeks slip, merge lab scopes, not modules."),
        h("li", {}, h("strong", {}, "Weekly review: "), "what did I ship, what could I not explain, what do I cut or change next week?")),
      h("h2", {}, "Repo layout"),
      h("pre", {}, "fde-journey/\n  m1-llm-api/    notes.md  cards.csv  lab/  design-doc.md\n  m2-rag/        notes.md  cards.csv  lab/  design-doc.md\n  ...\n  m6-capstone/   case-study.md  demo-link.md  handover/\n  weekly-reviews/2026-12-06.md")
    );
  }

  var TABS = ["notes", "test", "cards", "lab"];
  var TABNAME = { notes: "Notes", test: "Self-test", cards: "Flashcards", lab: "Lab" };

  function viewModule(id, tab) {
    var m = MODS.filter(function (x) { return x.id === id; })[0];
    if (!m) return h("p", {}, "Module not found.");
    tab = TABS.indexOf(tab) >= 0 ? tab : "notes";
    var s = modStats(m);
    var body;
    if (tab === "notes") body = notesTab(m);
    else if (tab === "test") body = testTab(m, s);
    else if (tab === "cards") body = cardsTab(m);
    else body = labTab(m, s);
    return h("div", {},
      h("div", { class: "muted" }, h("a", { href: "#/roadmap" }, "Roadmap"), " / Module " + m.id),
      h("h1", {}, m.title),
      h("p", { class: "lead" }, m.weeks.replace("-", " to ") + ". By the end: " + m.outcome.charAt(0).toLowerCase() + m.outcome.slice(1)),
      m.covers ? h("p", { class: "muted" }, "Covers " + m.covers + ".") : null,
      h("div", { class: "row", style: "justify-content:flex-start" },
        PDFS[m.id] ? h("a", { class: "btn", href: PDFS[m.id], download: true }, "Download PDF") : null,
        s.gate ? h("span", { class: "pill ok" }, "Gate passed") : h("span", { class: "pill" }, "Gate: " + s.solid + "/" + s.qn + " solid, need " + Math.ceil(0.8 * s.qn))),
      h("div", { class: "tabs", role: "tablist" }, TABS.map(function (t) {
        return h("a", { class: t === tab ? "on" : "", href: "#/module/" + id + "/" + t, role: "tab", "aria-selected": t === tab ? "true" : "false" }, TABNAME[t]);
      })),
      body);
  }

  function noteBox(id, label) {
    var ta = h("textarea", { "aria-label": label, placeholder: "Your note: plain words, how it fails, your 60-second answer" });
    ta.value = S.notes[id] || "";
    ta.addEventListener("input", function () { if (ta.value) S.notes[id] = ta.value; else delete S.notes[id]; save(); });
    var d = h("details", { class: "mynote" }, h("summary", {}, S.notes[id] ? "My note (saved)" : "Add my note"), ta);
    if (S.notes[id]) d.open = true;
    return d;
  }
  function notesTab(m) {
    return h("div", {},
      h("h2", {}, "Core concepts"),
      h("ul", { class: "clean" }, m.concepts.map(function (c, i) {
        return h("li", {}, h("span", { class: "term" }, c.term + ": "), c.desc, noteBox("m" + m.id + ".c" + i, "My note on " + c.term));
      })),
      h("h2", {}, "How it fails in production"),
      h("ul", { class: "clean" }, m.failures.map(function (f) { return h("li", {}, f); })),
      h("h2", {}, "My notes for this module"),
      noteBox("m" + m.id + ".free", "Free notes for module " + m.id),
      h("h2", {}, "Resources"),
      h("ul", { class: "clean" }, m.resources.map(function (r) { return h("li", {}, rich(r)); })));
  }

  function testTab(m, s) {
    return h("div", {},
      h("p", { class: "muted" }, "Answer each question from memory in the box, then mark it. Be honest: \"Solid\" means you could say it aloud in under a minute without notes."),
      h("div", { class: "gate" + (s.gate ? " pass" : "") }, s.gate ? "Gate passed: " + s.solid + " of " + s.qn + " solid." : s.solid + " of " + s.qn + " solid. You need " + Math.ceil(0.8 * s.qn) + " to pass, then do the 5-minute teach-back."),
      m.questions.map(function (q, i) {
        var k = "m" + m.id + ".q" + i, a = S.answers[k] || {};
        var ta = h("textarea", { "aria-label": "Your answer to question " + (i + 1), placeholder: "Your answer, from memory" });
        ta.value = a.text || "";
        ta.addEventListener("input", function () { S.answers[k] = Object.assign({}, S.answers[k], { text: ta.value }); save(); });
        function rate(r) { return function () { S.answers[k] = Object.assign({}, S.answers[k], { text: ta.value, rating: S.answers[k] && S.answers[k].rating === r ? null : r }); save(); render(true); }; }
        return h("div", { class: "card q" },
          h("div", { class: "qt" }, (i + 1) + ". " + q), ta,
          h("div", { class: "row", style: "justify-content:flex-start" },
            h("button", { class: "good" + (a.rating === "solid" ? " on" : ""), onclick: rate("solid"), "aria-pressed": a.rating === "solid" ? "true" : "false" }, "Solid"),
            h("button", { class: "bad" + (a.rating === "shaky" ? " on" : ""), onclick: rate("shaky"), "aria-pressed": a.rating === "shaky" ? "true" : "false" }, "Shaky")));
      }));
  }

  function cardsTab(m) {
    var cs = cardsOf(m), due = cs.filter(isDue).length;
    var front = h("input", { type: "text", "aria-label": "Card front", placeholder: "Front: a question or scenario (\"Customer says the agent loops forever. What do you check first?\")" });
    var back = h("textarea", { "aria-label": "Card back", placeholder: "Back: the answer" });
    var msg = h("p", { class: "muted", role: "status" }, "");
    return h("div", {},
      h("p", { class: "muted" }, cs.length + " cards in this module (" + cs.filter(function (c) { return c.custom; }).length + " yours). " + due + " due now."),
      h("div", { class: "row", style: "justify-content:flex-start" },
        due ? h("a", { class: "btn primary", href: "#/review/" + m.id }, "Review this module's due cards") : h("span", { class: "pill ok" }, "Nothing due"),
        h("a", { class: "btn", href: "#/review/cram/" + m.id }, "Cram this module")),
      h("div", { class: "card" }, h("h3", {}, "Add your own card"),
        h("p", { class: "muted" }, "Scenario cards work best: customer says X, what do you check first?"),
        front, h("div", { style: "margin-top:8px" }, back),
        h("div", { class: "row", style: "justify-content:flex-start" }, h("button", { class: "primary", onclick: function () {
          if (!front.value.trim() || !back.value.trim()) { msg.textContent = "Fill in both the front and the back."; return; }
          S.custom.push({ id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), mod: m.id, front: front.value.trim(), back: back.value.trim() });
          save(); render(true);
        } }, "Add card")), msg),
      h("table", {}, h("thead", {}, h("tr", {}, ["Card", "Box", "Next review", ""].map(function (t) { return h("th", {}, t); }))),
        h("tbody", {}, cs.map(function (c) {
          var st = S.cards[c.id];
          return h("tr", {}, h("td", {}, (S.flags[c.id] ? "⚑ " : "") + c.front + (c.custom ? " (yours)" : "")), h("td", {}, st ? st.box + "/5" : "new"), h("td", {}, st ? st.due : "now"),
            h("td", {}, c.custom ? h("button", { onclick: function () {
              S.custom = S.custom.filter(function (x) { return x.id !== c.id; }); delete S.cards[c.id]; delete S.flags[c.id]; save(); render(true);
            } }, "Delete") : null));
        }))));
  }

  function labTab(m, s) {
    return h("div", {},
      h("div", { class: "card" }, h("strong", {}, "Lab brief. "), rich(m.labText)),
      h("h2", {}, "Definition of done"),
      DOD.map(function (d, i) {
        var k = "m" + m.id + ".dod" + i;
        return h("label", { class: "chk" }, h("input", { type: "checkbox", checked: !!S.checks[k], onchange: function (e) { S.checks[k] = e.target.checked; save(); render(true); } }), d);
      }),
      h("h2", {}, "Module sign-off"),
      h("label", { class: "chk" }, h("input", { type: "checkbox", checked: !!S.checks["m" + m.id + ".lab"], onchange: function (e) { S.checks["m" + m.id + ".lab"] = e.target.checked; save(); render(true); } }),
        "Lab pushed to the repo and teach-back done"));
  }


  function viewGuide(initial) {
    var q = h("input", { type: "text", placeholder: "Filter topics and glossary", "aria-label": "Filter", value: initial || "" });
    var list = h("div", {});
    function draw() {
      var f = q.value.toLowerCase();
      function hit(o) { return !f || JSON.stringify(o).toLowerCase().indexOf(f) >= 0; }
      list.replaceChildren(h("div", {},
        h("h2", {}, "Background knowledge"),
        h("p", { class: "muted" }, "What to be comfortable with before the modules. Items marked likely strong are probably covered by backend experience, so skim the check question and move on."),
        h("div", { class: "grid" }, PRIMER.background.filter(hit).map(function (b) {
          return h("div", { class: "card" }, h("strong", {}, b.area), " ", b.level ? h("span", { class: "pill" }, b.level) : null,
            h("p", {}, b.text), b.check ? h("p", { class: "muted" }, "Check: " + b.check) : null);
        })),
        h("h2", {}, "Topic walkthroughs"),
        PRIMER.topics.filter(hit).map(function (tp) {
          var d = h("details", { class: "card" },
            h("summary", {}, h("strong", {}, "Topic " + tp.n + ": " + tp.title), " ", h("a", { class: "pill", href: "#/module/" + tp.module }, "Module " + tp.module)),
            h("p", {}, h("span", { class: "term" }, "Know first: "), tp.prereqs),
            h("p", {}, h("span", { class: "term" }, "The idea: "), tp.idea),
            h("p", { class: "term" }, "Walkthrough"),
            h("ol", { class: "clean" }, tp.steps.map(function (st) { return h("li", {}, st); })),
            tp.code ? h("pre", {}, tp.code) : null,
            h("p", {}, h("span", { class: "term" }, "Remember: "), tp.remember),
            h("p", {}, h("span", { class: "term" }, "Quick check: "), tp.check));
          if (f) d.open = true;
          return d;
        }),
        h("h2", {}, "Glossary"),
        h("table", {}, h("tbody", {}, PRIMER.glossary.filter(hit).map(function (g) { return h("tr", {}, h("td", {}, h("strong", {}, g.term)), h("td", {}, g.def)); })))));
    }
    q.addEventListener("input", draw);
    draw();
    return h("div", {},
      h("h1", {}, "Revision guide"),
      h("p", { class: "lead" }, "A short walkthrough of all 12 course topics, with the background you need first. Read a topic before its module, and again before the exit self-test."),
      h("div", { class: "row", style: "justify-content:flex-start" }, PDFS.guide ? h("a", { class: "btn", href: PDFS.guide, download: true }, "Download PDF") : null),
      h("div", { style: "margin-top:12px" }, q), list);
  }

  // ---------- review (spaced repetition) ----------
  var session = null;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function modOf(id) { return MODS.filter(function (m) { return m.id === id; })[0]; }
  function poolFor(modId, mode) {
    var all = modId ? (modOf(modId) ? cardsOf(modOf(modId)) : []) : allCards();
    if (mode === "cram") return shuffle(all).slice(0, 40);
    if (mode === "flagged") return all.filter(function (c) { return S.flags[c.id]; });
    return all.filter(isDue).slice(0, 30);
  }
  function reviewLinks(modId) {
    var flagged = allCards().filter(function (c) { return S.flags[c.id]; }).length, suffix = modId ? "/" + modId : "";
    return h("div", { class: "row", style: "justify-content:flex-start" },
      h("a", { class: "btn", href: "#/review/cram" + suffix }, "Cram mode"),
      h("a", { class: "btn", href: "#/review/flagged" + suffix }, "Flagged cards (" + flagged + ")"),
      h("a", { class: "btn", href: "#/review" }, "Due cards"));
  }
  function viewReview(modId, mode) {
    mode = mode || "";
    var key = mode + ":" + (modId || 0);
    if (!session || session.key !== key) session = { key: key, queue: poolFor(modId, mode), shown: false, done: 0 };
    var q = session.queue;
    var title = mode === "cram" ? "Cram mode" : mode === "flagged" ? "Flagged cards" : "Review";
    if (!q.length) {
      session = null;
      return h("div", {}, h("h1", {}, title),
        h("div", { class: "card" }, h("strong", {}, mode === "flagged" ? "No flagged cards." : "Nothing due right now."),
          mode === "flagged" ? " Flag a card during review to collect it here." : " Come back tomorrow, use cram mode to practise anyway, or spend the time on this week's lab."),
        reviewLinks(modId));
    }
    var c = q[0], m = modOf(c.mod);
    function grade(r) {
      // r: again | hard | good | easy
      if (mode !== "cram") {
        var st = S.cards[c.id] || { box: 0 };
        if (r === "again") st.box = 1;
        else if (r === "hard") st.box = Math.max(1, st.box);
        else if (r === "good") st.box = Math.min(5, st.box + 1);
        else st.box = Math.min(5, st.box + 2);
        st.due = addDays(today(), r === "hard" ? Math.max(1, Math.floor(INTERVALS[st.box] / 2)) : INTERVALS[st.box]);
        S.cards[c.id] = st;
      }
      logToday("reviewed");
      save();
      q.shift();
      if (r === "again") q.push(c); // see it again this session
      session.done++; session.shown = false; render(true);
    }
    session.grade = grade;
    session.reveal = function () { session.shown = true; render(true); };
    var flagged = !!S.flags[c.id];
    return h("div", {},
      h("h1", {}, title),
      h("p", { class: "muted" }, q.length + " left in this session. Say the answer aloud first, then reveal. Keys: space to reveal, 1 to 4 to rate."),
      h("div", { class: "card fc" },
        h("div", { class: "from" }, "Module " + m.id + ": " + m.title + (c.custom ? " (your card)" : "")),
        h("div", { class: "front" }, c.custom ? c.front : "What is: " + c.front + "?"),
        session.shown ? h("div", { class: "back" }, c.back) : null,
        h("div", { class: "row" }, session.shown
          ? [h("button", { class: "bad", onclick: function () { grade("again"); } }, "1 Again"),
             h("button", { onclick: function () { grade("hard"); } }, "2 Hard"),
             h("button", { class: "good", onclick: function () { grade("good"); } }, "3 Good"),
             h("button", { class: "primary", onclick: function () { grade("easy"); } }, "4 Easy")]
          : h("button", { class: "primary", onclick: session.reveal }, "Show answer")),
        h("div", { class: "row" }, h("button", { "aria-pressed": flagged ? "true" : "false", class: flagged ? "on bad" : "", onclick: function () {
          if (S.flags[c.id]) delete S.flags[c.id]; else S.flags[c.id] = true; save(); render(true);
        } }, flagged ? "Flagged (tap to unflag)" : "Flag as hard"))),
      reviewLinks(modId));
  }
  document.addEventListener("keydown", function (e) {
    var t = e.target && e.target.tagName;
    if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "/") {
      var sq = document.getElementById("sq"); if (sq) { e.preventDefault(); sq.focus(); } return;
    }
    if (!session || !session.queue || !session.queue.length) return;
    if (e.key === " " && !session.shown) { e.preventDefault(); session.reveal(); }
    else if (session.shown && "1234".indexOf(e.key) >= 0 && e.key) session.grade(["again", "hard", "good", "easy"][+e.key - 1]);
  });

  // ---------- weekly review ----------
  function viewWeekly() {
    var f = { shipped: h("textarea", { "aria-label": "What did I ship" }), stuck: h("textarea", { "aria-label": "What could I not explain" }), cut: h("textarea", { "aria-label": "What do I cut or change next week" }) };
    return h("div", {},
      h("h1", {}, "Weekly review"),
      h("p", { class: "lead" }, "Thirty minutes on Sunday. Three questions, then plan next week."),
      h("div", { class: "card" },
        h("h3", {}, "What did I ship?"), f.shipped,
        h("h3", {}, "What could I not explain?"), f.stuck,
        h("h3", {}, "What do I cut or change next week?"), f.cut,
        h("div", { class: "row", style: "justify-content:flex-start" }, h("button", { class: "primary", onclick: function () {
          if (!f.shipped.value && !f.stuck.value && !f.cut.value) return;
          S.reviews.unshift({ date: today(), shipped: f.shipped.value, stuck: f.stuck.value, cut: f.cut.value }); save(); render(true);
        } }, "Save review"))),
      S.reviews.length ? h("h2", {}, "Past reviews") : null,
      S.reviews.map(function (r, i) {
        return h("div", { class: "card" }, h("strong", {}, r.date),
          h("p", {}, h("span", { class: "term" }, "Shipped: "), r.shipped), h("p", {}, h("span", { class: "term" }, "Could not explain: "), r.stuck), h("p", {}, h("span", { class: "term" }, "Next week: "), r.cut),
          h("button", { onclick: function () { S.reviews.splice(i, 1); save(); render(true); } }, "Delete"));
      }));
  }

  // ---------- settings / data ----------
  function viewSettings() {
    var d = h("input", { type: "date", value: S.start, "aria-label": "Plan start date" });
    d.addEventListener("change", function () { if (d.value) { S.start = d.value; save(); render(true); } });
    var status = h("p", { class: "muted", role: "status" }, "");
    function say(t) { status.textContent = t; }
    function restore(text) {
      try { var o = JSON.parse(text); if (typeof o !== "object" || !o) throw new Error("bad"); S = Object.assign(blank(), o); save(); render(); }
      catch (e) { say("That does not look like a valid backup."); }
    }
    var fileIn = h("input", { type: "file", accept: "application/json", style: "display:none" });
    fileIn.addEventListener("change", function () {
      var f = fileIn.files[0]; if (!f) return;
      var r = new FileReader(); r.onload = function () { restore(r.result); }; r.readAsText(f);
    });
    var paste = h("textarea", { "aria-label": "Paste a backup here", placeholder: "Paste a copied backup here, then press Restore" });
    var armed = false;
    var resetBtn = h("button", { class: "bad", onclick: function () {
      if (!armed) { armed = true; resetBtn.textContent = "Click again to delete all progress"; return; }
      S = blank(); save(); render();
    } }, "Reset all progress");
    return h("div", {},
      h("h1", {}, "Your data"),
      memoryOnly ? h("div", { class: "card" }, "This browser blocked storage, so progress will be lost when you close the tab. Copy a backup before you leave.") : null,
      h("div", { class: "card" }, h("h3", {}, "Install on your phone or laptop"),
        h("p", { class: "muted" }, "Open this site in Chrome or Edge and use Install app in the address bar menu. On iPhone, open it in Safari, tap Share, then Add to Home Screen. After the first visit it also works offline. Your progress stays on that device, so use the backup below to move it."),
      ),
      h("div", { class: "card" }, h("h3", {}, "Plan start date"), h("p", { class: "muted" }, "Sets which week is highlighted on the roadmap."), d),
      h("div", { class: "card" }, h("h3", {}, "Backup"),
        h("p", { class: "muted" }, "Progress, notes and quick notes live in this browser. Keep a copy, or move them to another device. Files you added on the Notes page are not included, so keep your originals."),
        h("div", { class: "row", style: "justify-content:flex-start" },
          h("button", { onclick: function () {
            var text = JSON.stringify(S, null, 1);
            try { navigator.clipboard.writeText(text).then(function () { say("Backup copied to the clipboard."); }, function () { say("Copy was blocked here. Use Export file instead."); }); }
            catch (e) { say("Copy was blocked here. Use Export file instead."); }
          } }, "Copy backup"),
          h("button", { onclick: function () {
            try {
              var a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" })), download: "fde-journey-progress-" + today() + ".json" });
              document.body.appendChild(a); a.click(); a.remove(); say("If nothing downloaded, use Copy backup instead.");
            } catch (e) { say("Export was blocked here. Use Copy backup instead."); }
          } }, "Export file"),
          h("button", { onclick: function () { fileIn.click(); } }, "Import file"), fileIn),
        h("div", { style: "margin-top:10px" }, paste, h("div", { class: "row", style: "justify-content:flex-start" }, h("button", { onclick: function () { restore(paste.value); } }, "Restore from pasted backup"))),
        status),
      h("div", { class: "card" }, h("h3", {}, "Reset"), resetBtn));
  }

  // ---------- router ----------
  function render(keepFocus) {
    var parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    var r = parts[0] || "today", view;
    if (r === "today") view = viewToday();
    else if (r === "roadmap") view = viewHome();
    else if (r === "basics") view = parts[1] ? viewLesson(+parts[1]) : viewBasics();
    else if (r === "notes") view = viewNotes();
    else if (r === "search") view = viewSearch(parts[1] ? decodeURIComponent(parts.slice(1).join("/")) : "");
    else if (r === "module") view = viewModule(+parts[1], parts[2]);
    else if (r === "system") view = viewSystem();
    else if (r === "guide") view = viewGuide(parts[1] ? decodeURIComponent(parts[1]) : "");
    else if (r === "review") {
      var rm = parts[1] === "cram" || parts[1] === "flagged" ? parts[1] : "";
      view = viewReview(+(rm ? parts[2] : parts[1]) || 0, rm);
    }
    else if (r === "weekly") view = viewWeekly();
    else if (r === "settings") view = viewSettings();
    else { r = "today"; view = viewToday(); }
    if (r !== "review") session = null;
    var y = window.scrollY;
    app.replaceChildren(view);
    Array.prototype.forEach.call(document.querySelectorAll("#nav a"), function (a) { a.classList.toggle("on", a.getAttribute("data-r") === (r === "module" ? "roadmap" : r)); });
    var more = document.getElementById("more");
    if (more) { if (keepFocus !== true) more.removeAttribute("open"); more.classList.toggle("on", !!more.querySelector("a.on")); }
    refreshChrome();
    if (keepFocus === true) window.scrollTo(0, y); else { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", function () { render(); });
  document.getElementById("sf").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = document.getElementById("sq").value.trim();
    if (q) location.hash = "#/search/" + encodeURIComponent(q);
  });
  render();
  try {
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(function () {});
  } catch (e) { /* offline mode is optional */ }
})();
