---
id: 2
title: Agent harnesses and choosing models
weeks: Weeks 4-6
covers: Topics 3 and 4: Harness Engineering with LangChain, Deep Agents and the Claude Agent SDK; choosing frontier, open-source and local LLMs
outcome: Design the harness around a model on purpose, build the same agent in three frameworks, and choose a model for a customer using evidence on intelligence, speed, cost and privacy.
lab: Build one task agent three ways: a raw loop with the Claude Agent SDK, LangChain create_agent, and Deep Agents. Compare them in a table (lines of code, control, debugging, context handling, human approval). Then run a model bake-off on 30 real cases across a frontier model, an open-weight model and a local model, measuring accuracy, latency, cost per 1,000 tasks and privacy fit.
---
## Core concepts
- **Agent = model + harness:** The harness is everything except the model: the loop, tools, context handling, safety controls, orchestration and extension points. Harness engineering is designing and improving that runtime.
- **Workflow or agent:** A workflow follows code paths you wrote; an agent decides its own next step. Start simple and add autonomy only when the task needs it. Know the five patterns: prompt chaining, routing, parallelisation, orchestrator-workers, evaluator-optimiser.
- **Tool design:** Few tools with clear names. The description is a prompt. Return short results and error messages that tell the model what to try next.
- **Frameworks, runtimes and harnesses:** LangChain gives building blocks and a minimal create_agent harness. LangGraph is the graph runtime underneath. Deep Agents is an opinionated harness on top, bundling planning, a virtual filesystem, subagents and memory.
- **Deep Agents capabilities:** A planning tool, a virtual filesystem for offloading context, subagents for context isolation, long-term memory across threads, skills and human-in-the-loop approval.
- **Claude Agent SDK:** Anthropic's harness, the same loop, tools and context handling that power Claude Code, available as a library. Know how it differs from Deep Agents in control, built-ins and model choice.
- **Context management:** Offload large tool results to files, summarise old turns, keep a stable prefix for caching, and give subagents their own clean context.
- **Choosing a model:** Compare frontier, open-weight and local models on four axes: intelligence on your task, speed, token cost, and privacy or data-residency needs. Test on your own cases, not leaderboards.
- **Routing and fallbacks:** Send easy steps to small cheap models and hard steps to frontier models, and keep a fallback when a provider is down. Watch licence terms and hosting cost for open-weight models.
- **Free and local options:** Every lab can run at no cost. Use free tiers, open-weight models, and local inference with Ollama or vLLM, and swap in a paid frontier model only where the bake-off shows it is needed.

## How it fails in production
- Too many similar tools, so the agent picks the wrong one.
- Tool errors swallowed, so the agent carries on as if it worked.
- A big framework hides the loop, and nobody on the team can debug it.
- A model chosen from a benchmark that does not match the customer's documents.
- A local model that is cheap per token but too slow or too weak for the real task.

## Resources
- Udemy FDE course: the sections on harness engineering, the Claude Agent SDK, LangChain Deep Agents, and local inference and free models.
- Deep Agents overview: https://docs.langchain.com/oss/python/deepagents/overview
- Anthropic's "Building effective agents" article and the Claude Agent SDK docs.
- Anthropic Academy: Introduction to MCP; Introduction to Agent Skills.
- Ollama or vLLM docs for running open-weight models locally.

## Lab
Build one task agent three ways: a raw loop with the Claude Agent SDK, LangChain create_agent, and Deep Agents. Compare them in a table (lines of code, control, debugging, context handling, human approval). Then run a model bake-off on 30 real cases across a frontier model, an open-weight model and a local model, measuring accuracy, latency, cost per 1,000 tasks and privacy fit.

## Exit self-test
1. Explain "agent = model + harness" and name five parts of a harness.
2. A customer wants "an agent" for invoice matching. How do you decide between a workflow and an agent?
3. When would you pick Deep Agents over plain LangChain or the Claude Agent SDK, and when not?
4. A bank says documents cannot leave its network. Which model options remain, and what do you test first?
5. How do you present a model choice to a customer so it survives their questions on cost and quality?
