# FDE Journey

A 16-week study system for becoming a Forward Deployed Engineer (FDE) in generative and agentic AI.
Six modules covering a 12-topic FDE course syllabus, each with notes, flashcards, an exit self-test and a lab, plus a small web app that tracks progress.

**Live app:** https://tejvaidya.github.io/fde-journey/

## What is here

| Path | What it is |
| --- | --- |
| `content/module-N.md` | Source of truth for each module's notes, self-test and lab |
| `pdf/` | One PDF per module, generated from the markdown |
| `docs/` | The web app (plain HTML, CSS and JS, no build step to run it). Served by GitHub Pages |
| `scripts/build.py` | Regenerates `docs/data.js` and the PDFs from `content/` |

## Modules

| # | Module | Weeks | Course topics |
| --- | --- | --- | --- |
| 1 | Role, foundations and Claude Code (ADLC) | 1-3 | FDE and AI Architect skills; Claude Code and ADLC |
| 2 | Agent harnesses and choosing models | 4-6 | Harness engineering (LangChain, Deep Agents, Claude Agent SDK); frontier, open and local LLMs |
| 3 | Evals, observability and agentic memory | 7-9 | Langfuse evals; Agentic RAG over MCP with vector stores |
| 4 | Production workflows and scaling | 10-12 | LangGraph durable state and human in the loop; swarms, LLM as a judge, self-improvement |
| 5 | Security and enterprise architecture | 13-15 | Prompt injection and the lethal trifecta; AI gateways, context layer, MCP gateway |
| 6 | Deploy on AgentCore and lead the engagement | 16-19 | AgentCore Runtime, Gateway, Policy, Memory; discovery, metrics, governance, handover; capstone |

Weeks 20-21 are for exam prep. The Udemy course is a 3-week sprint: if you can study full time, follow its sections in order and use these modules as the checklist (roughly 5 to 6 weeks with the extra labs and tests).

## Using the app

- **Roadmap:** module progress and an 18-week tracker.
- **Review:** spaced-repetition flashcards (five boxes, 1/2/4/8/16-day gaps) built from each module's core concepts.
- **Module pages:** notes, self-test (write your answer, mark it Solid or Shaky; 80% Solid passes the gate), flashcards and the lab checklist.
- **Weekly:** the three-question Sunday review.
- **Data:** export or import your progress as JSON. Progress is stored in your browser only.

Run locally: open `docs/index.html` in a browser, or `python3 -m http.server -d docs`.

## Editing the content

1. Edit `content/module-N.md`. Keep the headings (`Core concepts`, `How it fails in production`, `Resources`, `Lab`, `Exit self-test`) and the `- **Term:** description` bullet shape, because flashcards are built from it.
2. Run `python3 scripts/build.py` (needs Google Chrome or Chromium for the PDFs; add `--no-pdf` to skip them).
3. Commit and push. GitHub Pages redeploys from `docs/` on `main`.

## Credentials covered

The Udemy certificate of completion and free Anthropic Academy certificates along the way, then one proctored exam in weeks 20-21: Claude Certified Architect: Foundations (Claude Partner Network members only) or the Databricks Generative AI Engineer Associate. Confirm current fees and eligibility on each provider's site.

## Study features

- **Today** (home): cards due, streak, today's session by weekday, current module, 7-day review chart.
- **Flashcards**: Again / Hard / Good / Easy, keyboard shortcuts (space, 1 to 4), flag hard cards, cram mode, and your own cards per module.
- **Notes**: a note under every concept plus free notes per module; all listed on the Notes page.
- **Search**: header box or press `/`; covers modules, guide, glossary, your notes and cards.
- **Installable and offline**: web app manifest plus service worker. Progress stays in each device's browser, so use Data to back up or move it.
- **Basics**: eight in-depth lessons (LLMs, prompting, tool calling, RAG, memory, evals, security, shipping) in `docs/basics.js`, each with check questions and a done tick.
