---
id: 1
title: Role, foundations and Claude Code (ADLC)
weeks: Weeks 1-3
covers: Topics 1 and 2: AI Architect and FDE skills with a roadmap; Claude Code and the Agentic Development Lifecycle
outcome: Know exactly what an AI Architect and FDE are paid to do, call an LLM API reliably, and ship faster with Claude Code without giving up accountability for the result.
lab: Build the structured-extraction FastAPI service with Claude Code under ADLC rules. Write intent.md and CLAUDE.md first, add tests before code, add a hook that blocks commits when tests fail, and review every diff yourself. Keep a log of agent changes you accepted and rejected. Also fill in a skills gap scorecard against the FDE skills list and turn it into your own plan.
---
## Core concepts
- **FDE and AI Architect skills:** An FDE is embedded with a customer to build, deploy and operate AI systems in their environment. An AI Architect designs the overall system and its trade-offs. Both need production engineering, LLM and agent skills, integration and security knowledge, and strong customer communication.
- **Skills gap scorecard:** Rate yourself 1 to 5 on each skill area (backend, LLM apps, agents, evals, security, cloud deployment, discovery and communication) and plan study time against the lowest scores.
- **Tokens and context window:** You pay and wait per token. The window is the model's working memory, and very long inputs make it miss details in the middle.
- **Structured output and tool use:** Define a schema or a tool, validate with Pydantic, and retry with the validation error fed back. The model asks for a tool call and your code runs it.
- **Cost and latency levers:** Streaming, prompt caching (keep the stable prefix first), batch APIs, and smaller models for easy steps.
- **Agentic Development Lifecycle (ADLC):** A way of building software where agents write much of the code and humans set intent, review and own the outcome. Each stage leaves an artifact the next stage reads, and the commit history becomes the audit trail.
- **intent.md and CLAUDE.md:** intent.md records what is wanted, why, and under what constraints, in plain words and under version control. CLAUDE.md holds project knowledge the agent reads each session: build commands, conventions, things never to do.
- **Skills, hooks and permissions in Claude Code:** A skill makes a good behaviour likely. A hook is deterministic and can allow, ask or block an action. Use a hook for anything that must always hold.
- **Staying accountable:** The agent proposes, you own the merge. Read every diff, run the tests yourself, keep changes small, and never accept code you cannot explain to the customer.

## How it fails in production
- Invented fields or values that look valid but are wrong.
- Output cut off at max_tokens and parsed as if complete.
- A large agent-written diff is merged after a skim, and nobody can explain how it works.
- CLAUDE.md goes stale, so the agent follows old conventions.
- Rules that must always hold are written as prompts instead of hooks, so they are sometimes ignored.

## Resources
- Udemy FDE course: the sections on the FDE role and roadmap, and on Claude Code and the ADLC (the AI-native SDLC).
- Anthropic Academy: AI Fluency; Claude Code in Action; Building with the Claude API.
- Anthropic prompt engineering overview: https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- What an FDE does: https://www.datacamp.com/blog/what-is-forward-deployed-engineer
- The seven skills of an FDE: https://www.fullstack.com/blog/the-seven-skills-that-define-a-forward-deployed-engineer

## Lab
Build the structured-extraction FastAPI service with Claude Code under ADLC rules. Write intent.md and CLAUDE.md first, add tests before code, add a hook that blocks commits when tests fail, and review every diff yourself. Keep a log of agent changes you accepted and rejected. Also fill in a skills gap scorecard against the FDE skills list and turn it into your own plan.

## Exit self-test
1. Describe the difference between an FDE and an AI Architect, and name your three biggest skill gaps for each.
2. Why does a changing timestamp at the start of a system prompt hurt prompt caching?
3. What goes in intent.md and CLAUDE.md, and why are they better than a long chat history?
4. When do you use a skill and when a hook in Claude Code?
5. The agent produced a 600-line diff that passes tests. What do you do before it merges?
