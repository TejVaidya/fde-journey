# FDE Journey

A 16-week study system for becoming a Forward Deployed Engineer (FDE) in generative and agentic AI.
Six modules, each with notes, flashcards, an exit self-test and a lab, plus a small web app that tracks progress.

**Live app:** https://tejvaidya.github.io/fde-journey/

## What is here

| Path | What it is |
| --- | --- |
| `content/module-N.md` | Source of truth for each module's notes, self-test and lab |
| `pdf/` | One PDF per module, generated from the markdown |
| `docs/` | The web app (plain HTML, CSS and JS, no build step to run it). Served by GitHub Pages |
| `scripts/build.py` | Regenerates `docs/data.js` and the PDFs from `content/` |

## Modules

1. LLM and API foundations (weeks 1-3)
2. RAG and data (weeks 4-6)
3. Agents, tool use and MCP (weeks 7-9)
4. Evals, reliability and security (weeks 10-11)
5. Production and enterprise integration (weeks 12-14)
6. FDE craft and capstone (weeks 15-16)

Weeks 17-18 are for exam prep.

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

Free Anthropic Academy certificates along the way, then one proctored exam in weeks 17-18: Claude Certified Architect: Foundations (Claude Partner Network members only) or the Databricks Generative AI Engineer Associate. Confirm current fees and eligibility on each provider's site.
