---
id: 4
title: Evals, reliability and security
weeks: Weeks 10-11
outcome: Prove that a system works, catch regressions before a customer does, and explain its security posture to an IT reviewer.
lab: Add to your Module 2 and 3 labs a 50-case eval harness run in CI, tracing, a cost report, and ten prompt-injection test cases with the defences that stop them. Write a one-page threat model.
---
## Core concepts
- **Eval set:** 50 or more real cases with expected outcomes, split into easy, typical and nasty. Grow it from every production failure.
- **Graders:** Exact match and code checks first, then an LLM judge for open-ended answers. Calibrate the judge against 20 cases you graded by hand, and watch for bias toward long answers.
- **Regression gate:** Run the eval in CI on every prompt, model or retrieval change, and block merges that drop the score.
- **Observability:** Trace every run (inputs, tool calls, latency, tokens, cost) with a tool such as Langfuse or LangSmith, or your own structured logs.
- **Reliability patterns:** Timeouts, retries with backoff, idempotency keys, fallbacks to a simpler model or path, and a graceful "I cannot do that" answer.
- **Security basics:** Prompt injection, data exfiltration through tool output, least-privilege credentials per tool, secrets handling, PII redaction, audit logs.
- **Guardrails:** Input and output checks, allow-lists for actions, and human review for high-risk steps.
- **Cost control:** Per-run and per-customer budgets, caching, and model routing.

## How it fails in production
- The eval set is too clean, so scores look great and users still complain.
- An LLM judge rewards fluent wrong answers.
- A small prompt tweak breaks an edge case nobody tested.
- The agent holds one broad credential, so a single injection reaches everything.
- Logs capture customer PII with no retention rule.

## Resources
- Anthropic docs on evaluations and on mitigating jailbreaks and prompt injection.
- OWASP Top 10 for LLM Applications; Ragas and Langfuse docs.

## Lab
Add to your Module 2 and 3 labs a 50-case eval harness run in CI, tracing, a cost report, and ten prompt-injection test cases with the defences that stop them. Write a one-page threat model.

## Exit self-test
1. How do you check that an LLM judge can be trusted?
2. Your prompt change lifts the average score but breaks two important cases. What does your process do?
3. Walk through one prompt-injection attack on your agent and the layered defences.
4. Which credentials should each tool hold, and why?
5. What do you log, and what must you never log?
