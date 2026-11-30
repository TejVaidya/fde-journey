---
id: 3
title: Evals, observability and agentic memory
weeks: Weeks 7-9
covers: Topics 5 and 6: evals and observability in Langfuse; long-term memory with Agentic RAG over MCP and vector datastores
outcome: Measure agents with evals and traces, let the numbers drive architecture decisions, and give agents long-term memory through retrieval tools exposed over MCP.
lab: Instrument your Module 2 agent with Langfuse. Build a 50-case dataset, run experiments on at least two architecture options, and make one design decision from the results. Add a business-outcome metric to the dashboard. Then build an MCP server over pgvector that offers search, remember and forget tools, and let the agent decide when to retrieve.
---
## Core concepts
- **Eval set:** 50 or more real cases with expected outcomes, split into easy, typical and nasty. Grow it from every production failure.
- **Graders:** Code checks and exact match first, then an LLM judge for open-ended answers. Calibrate the judge against cases you graded by hand.
- **Tracing in Langfuse:** Record each run as a trace with spans for model calls and tool calls, plus tokens, latency and cost. Traces show where an agent wasted steps or failed.
- **Datasets and experiments:** Store test cases as a dataset, run each architecture or prompt version against it, and compare scores side by side before you decide.
- **Evals drive architecture:** Use results to choose: single agent or workflow, which model per step, how many tools, whether retrieval helps. Record the decision and the numbers in a short decision log.
- **Business outcomes:** Track what the customer cares about (minutes saved per case, cost per resolved ticket, error rate) next to technical scores, and report both.
- **Agentic RAG:** The agent decides when to retrieve, what to ask for, and whether to retry with a better query, instead of a fixed retrieve-then-generate pipeline. Hybrid search and reranking still matter.
- **Memory over MCP:** Expose search, remember and forget as MCP tools backed by a vector store such as pgvector, so any compatible agent can use the same memory.
- **Memory design:** Separate short-term (the thread) from long-term (across threads). Scope memories per user or tenant, add timestamps and expiry, and let users view and delete what is stored.

## How it fails in production
- An eval set that is too clean, so scores look great and users still complain.
- An LLM judge that rewards fluent wrong answers.
- Traces that capture customer PII with no retention rule.
- The agent retrieves on every turn, or never, because tool descriptions are vague.
- Stale or wrong memories that the agent trusts, or memories leaking across users.

## Resources
- Udemy FDE course: the sections on evals and observability, and on Agentic RAG and memory over MCP.
- Langfuse docs: tracing, datasets, experiments and scores. https://langfuse.com/docs
- Ragas docs for retrieval and faithfulness metrics; pgvector README.
- Anthropic Academy: MCP: Advanced Topics.
- Anthropic's contextual retrieval write-up.

## Lab
Instrument your Module 2 agent with Langfuse. Build a 50-case dataset, run experiments on at least two architecture options, and make one design decision from the results. Add a business-outcome metric to the dashboard. Then build an MCP server over pgvector that offers search, remember and forget tools, and let the agent decide when to retrieve.

## Exit self-test
1. How do you check that an LLM judge can be trusted?
2. Your change lifts the average score but breaks two important cases. What does your process do?
3. Which business metric would you show a customer next to accuracy, and how do you measure it?
4. How does agentic RAG differ from a fixed RAG pipeline, and when is the extra complexity worth it?
5. How do you stop one user's memories reaching another, and let a user delete theirs?
