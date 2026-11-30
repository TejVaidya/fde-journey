---
id: 6
title: FDE craft and capstone
weeks: Weeks 15-16
outcome: Walk into an ambiguous customer problem, agree what success means, ship a thin first version, and hand it over.
lab: Capstone. Invent a customer from a domain you have worked in and write a one-page brief. Deliver discovery notes and scope, a working system reusing your earlier labs, a 5-minute demo recording, a handover pack, a 1,000-word case study, and two recorded mock customer sessions.
---
## Core concepts
- **Discovery:** Ask about the workflow, not the technology. Count volume, time per task, error rate and who owns the data. The Mom Test (Rob Fitzpatrick) is the standard primer.
- **Success metric first:** Agree one number, for example minutes per claim triaged, before you build anything.
- **Scoping:** A thin vertical slice deliverable in two weeks, with a one-page scope that lists non-goals.
- **Stakeholder map:** Champion, economic buyer, IT and security, end users, and the sceptic. Each needs something different from you.
- **Demo craft:** Use the customer's own data, show a failure and how the system handles it, and tell a five-minute story of before, after and next.
- **Expectation setting:** The system is probabilistic. Agree an accuracy target, an escalation path for low-confidence cases, and a review cadence.
- **Feedback loop:** Ship weekly, read the traces, tune, and keep a visible changelog.
- **Product feedback:** Write up patterns you see across customers. Passing these to the product team is part of the job.

## How it fails in production
- Building before the metric is agreed, so "done" is an opinion.
- A demo on cherry-picked data that collapses on real documents.
- Scope creep, until you are the customer's one-person support desk.
- No handover, so the system stops when you leave.

## Resources
- KDnuggets: 7 steps to become an FDE. https://www.kdnuggets.com/7-steps-to-become-a-forward-deployed-engineer-in-2026
- FullStack: the seven skills of an FDE. https://www.fullstack.com/blog/the-seven-skills-that-define-a-forward-deployed-engineer
- Write three STAR-format stories from your own past projects for interviews.

## Lab
Capstone. Invent a customer from a domain you have worked in (broker submissions or claims triage are good fits) and write a one-page brief. Deliver discovery notes and scope with the success metric, a working system reusing your RAG, agent, eval and deployment labs, a 5-minute demo recording, a handover pack (runbook, architecture diagram, training outline), a 1,000-word case study, and two recorded mock customer sessions with a friend playing the customer.

## Exit self-test
1. A customer says "we want an AI assistant". List your first five discovery questions.
2. How do you set an accuracy target for a system that will never be perfect?
3. The demo fails live. What do you do in the next 60 seconds?
4. What belongs in a one-page scope, and what do you refuse to put in it?
5. Give a two-minute answer to "tell me about a time you shipped something ambiguous".
