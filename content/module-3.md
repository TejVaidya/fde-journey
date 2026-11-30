---
id: 3
title: Agents, tool use and MCP
weeks: Weeks 7-9
outcome: Decide when a task needs an agent at all, design tools a model uses well, and build an MCP server with an agent on top.
lab: A Python MCP server wrapping two systems plus an agent that uses it. Write actions need human approval, runs stop at a step budget, and every run produces a readable trace.
---
## Core concepts
- **Workflow or agent:** A workflow follows code paths you wrote; an agent decides its own next step. Start with the simplest thing that works and add autonomy only when the task needs it.
- **Five workflow patterns:** Prompt chaining, routing, parallelisation, orchestrator-workers, evaluator-optimiser. Know one customer example for each.
- **Agent loop:** Observe, decide, act, observe. Set a step limit, a token budget and a clear stop condition.
- **Tool design:** Few tools with clear names. The description is a prompt, so write it like one. Return short results and error messages that tell the model what to try next.
- **MCP:** A standard way to expose tools, resources and prompts to any compatible client. Know stdio versus HTTP transport, and when a plain function tool is enough.
- **Frameworks:** Build the raw loop once, then use one framework (Claude Agent SDK or LangGraph) and know what the other gives you.
- **Memory and state:** The context window, external stores, scratch files, and compaction when history grows.
- **Human approval:** Put a gate in front of anything irreversible, such as payments, deletes and sent emails.
- **Multi-agent:** Only for work that parallelises or needs separate contexts. It costs more and is harder to debug.

## How it fails in production
- Loops that never end, or spend the budget on one stuck step.
- Wrong tool chosen once there are many similar tools.
- Tool errors swallowed, so the agent carries on as if it worked.
- Instructions hidden in a tool result or web page that the agent obeys (prompt injection).
- Small mistakes that compound over twenty steps.

## Resources
- Anthropic Academy: Introduction to MCP; MCP Advanced Topics; Introduction to Agent Skills; Claude Code in Action.
- Anthropic's "Building effective agents" article; the DeepLearning.AI Agentic AI course; LangGraph docs.

## Lab
A Python MCP server wrapping two systems (for example a mock ticketing API and a Postgres database) plus an agent that uses it. Write actions need human approval, runs stop at a step budget, and every run produces a readable trace.

## Exit self-test
1. A customer wants "an agent" for invoice matching. How do you decide between a workflow and an agent?
2. Why is an overlong tool list a problem, and what do you do about it?
3. Where can prompt injection enter an agent, and which controls limit the damage?
4. What does MCP give you over hand-written function tools, and what does it cost?
5. How do you keep a thirty-step agent run from drifting off course?
