"use strict";
(function () {
  var MODS = window.MODULES || [];
  var PDFS = window.PDFS || {};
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
  function blank() { return { start: "2026-12-01", checks: {}, answers: {}, cards: {}, weeks: {}, reviews: [] }; }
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
    return m.concepts.map(function (c, i) { return { id: "m" + m.id + ".c" + i, mod: m.id, front: c.term, back: c.desc }; });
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
      h("div", { class: "muted" }, h("a", { href: "#/" }, "Roadmap"), " / Module " + m.id),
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

  function notesTab(m) {
    return h("div", {},
      h("h2", {}, "Core concepts"),
      h("ul", { class: "clean" }, m.concepts.map(function (c) { return h("li", {}, h("span", { class: "term" }, c.term + ": "), c.desc); })),
      h("h2", {}, "How it fails in production"),
      h("ul", { class: "clean" }, m.failures.map(function (f) { return h("li", {}, f); })),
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
    return h("div", {},
      h("p", { class: "muted" }, cs.length + " cards from this module's core concepts. " + due + " due now."),
      h("div", { class: "row", style: "justify-content:flex-start" }, due ? h("a", { class: "btn primary", href: "#/review/" + m.id }, "Review this module's due cards") : h("span", { class: "pill ok" }, "Nothing due")),
      h("table", {}, h("thead", {}, h("tr", {}, ["Card", "Box", "Next review"].map(function (t) { return h("th", {}, t); }))),
        h("tbody", {}, cs.map(function (c) {
          var st = S.cards[c.id];
          return h("tr", {}, h("td", {}, c.front), h("td", {}, st ? st.box + "/5" : "new"), h("td", {}, st ? st.due : "now"));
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


  function viewGuide() {
    var q = h("input", { type: "text", placeholder: "Filter topics and glossary", "aria-label": "Filter" });
    var list = h("div", {});
    function draw() {
      var f = q.value.toLowerCase();
      function hit(o) { return !f || JSON.stringify(o).toLowerCase().indexOf(f) >= 0; }
      list.replaceChildren(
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
        h("table", {}, h("tbody", {}, PRIMER.glossary.filter(hit).map(function (g) { return h("tr", {}, h("td", {}, h("strong", {}, g.term)), h("td", {}, g.def)); }))));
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
  function viewReview(modId) {
    var pool = (modId ? cardsOf(MODS.filter(function (m) { return m.id === modId; })[0] || { id: 0, concepts: [] }) : allCards()).filter(isDue);
    if (!session || session.mod !== (modId || 0)) session = { mod: modId || 0, queue: pool.slice(0, 30), shown: false, done: 0 };
    var q = session.queue;
    if (!q.length) {
      session = null;
      return h("div", {}, h("h1", {}, "Review"), h("div", { class: "card" }, h("strong", {}, "Nothing due right now."), " Come back tomorrow, or use the time on this week's lab."), h("a", { class: "btn", href: "#/" }, "Back to roadmap"));
    }
    var c = q[0], m = MODS.filter(function (x) { return x.id === c.mod; })[0];
    function grade(good) {
      var st = S.cards[c.id] || { box: 0 };
      st.box = good ? Math.min(5, st.box + 1) : 1;
      st.due = addDays(today(), INTERVALS[st.box]);
      S.cards[c.id] = st; save();
      q.shift();
      if (!good) q.push(c); // see it again this session
      session.done++; session.shown = false; render(true);
    }
    return h("div", {},
      h("h1", {}, "Review"),
      h("p", { class: "muted" }, q.length + " left in this session. Say the answer aloud first, then reveal."),
      h("div", { class: "card fc" },
        h("div", { class: "from" }, "Module " + m.id + ": " + m.title),
        h("div", { class: "front" }, "What is: " + c.front + "?"),
        session.shown ? h("div", { class: "back" }, c.back) : null,
        h("div", { class: "row" }, session.shown
          ? [h("button", { class: "bad", onclick: function () { grade(false); } }, "Again"), h("button", { class: "good", onclick: function () { grade(true); } }, "Got it")]
          : h("button", { class: "primary", onclick: function () { session.shown = true; render(true); } }, "Show answer"))));
  }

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
      h("div", { class: "card" }, h("h3", {}, "Plan start date"), h("p", { class: "muted" }, "Sets which week is highlighted on the roadmap."), d),
      h("div", { class: "card" }, h("h3", {}, "Backup"),
        h("p", { class: "muted" }, "Progress lives in this browser. Keep a copy, or move it to another device."),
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
    var r = parts[0] || "home", view;
    if (r === "module") view = viewModule(+parts[1], parts[2]);
    else if (r === "system") view = viewSystem();
    else if (r === "guide") view = viewGuide();
    else if (r === "review") view = viewReview(parts[1] ? +parts[1] : 0);
    else if (r === "weekly") view = viewWeekly();
    else if (r === "settings") view = viewSettings();
    else { r = "home"; view = viewHome(); }
    if (r !== "review") session = null;
    var y = window.scrollY;
    app.replaceChildren(view);
    Array.prototype.forEach.call(document.querySelectorAll("#nav a"), function (a) { a.classList.toggle("on", a.getAttribute("data-r") === (r === "module" ? "home" : r)); });
    refreshChrome();
    if (keepFocus === true) window.scrollTo(0, y); else { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", function () { render(); });
  render();
})();
