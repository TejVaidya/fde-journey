---
id: 4
title: Production workflows and scaling
weeks: Weeks 10-12
covers: Topics 7 and 8: production LangGraph workflows with durable state, crash recovery and human in the loop; agent swarms, LLM as a judge and recursive self-improvement
outcome: Build agent workflows that survive crashes and wait for humans, then scale and improve them safely with multiple agents, judges and eval-gated self-improvement.
lab: Build a LangGraph workflow with a Postgres checkpointer and an approval step using interrupt. Prove recovery by killing the process mid-run and resuming from the same thread. Then add an orchestrator with three worker agents, an LLM judge scoring outputs, and a loop that proposes prompt improvements and accepts them only when a held-out eval set improves.
---
## Core concepts
- **Graph state:** A LangGraph workflow is nodes that read and update a shared state, joined by edges. Keep state small, typed and serialisable.
- **Checkpointers and threads:** Compile the graph with a checkpointer and give each run a thread_id. State is saved at each step, so a run can resume from its last checkpoint after a crash.
- **Durability modes:** Choose how often state is saved. Saving more often is safer and slower. Pick per workflow and test the crash case.
- **Human in the loop with interrupt:** interrupt pauses the graph and saves state, and Command(resume=...) continues with the human's answer. Use it for approvals, edits and missing information.
- **Resume semantics:** On resume the node restarts from its beginning. Put side effects after the interrupt or make them idempotent, and avoid non-deterministic loops around interrupts.
- **Checkpointer versus store:** A checkpointer holds one thread's state. A store holds information across threads. Use a durable database in production, not in-memory saving.
- **Agent teams, swarms and fleets:** A team is a few specialised agents on one task. A swarm is an orchestrator splitting work across many parallel workers with separate contexts, good for breadth (research, many documents) and not for tasks one agent handles well. A fleet is many deployed agents managed together, with versioning, monitoring and cost limits.
- **LLM as a judge:** A model scores outputs against a rubric. Calibrate it against human grades, randomise answer order, and watch for bias toward long answers or its own style.
- **Recursive self-improvement:** Let the system propose changes to prompts, tools or harness, and accept a change only if it improves a held-out eval set with no regression. A human approves anything that touches production.

## How it fails in production
- Non-idempotent side effects (a payment, an email) repeated after a resume.
- State that grows until checkpoints are slow or too large.
- In-memory checkpointing that loses everything in a real crash.
- A swarm that multiplies cost and noise without improving results.
- Self-improvement that overfits the eval set, or a judge that the improvement loop learns to game.

## Resources
- Udemy FDE course: the sections on durable state and human in the loop with LangGraph, agent teams, swarms and fleets, and recursive self-improvement.
- LangGraph durable execution: https://docs.langchain.com/oss/python/langgraph/durable-execution
- LangGraph interrupts: https://docs.langchain.com/oss/python/langgraph/interrupts
- Anthropic's article on how its multi-agent research system was built.
- DeepLearning.AI courses on LangGraph and agentic workflows.

## Lab
Build a LangGraph workflow with a Postgres checkpointer and an approval step using interrupt. Prove recovery by killing the process mid-run and resuming from the same thread. Then add an orchestrator with three worker agents, an LLM judge scoring outputs, and a loop that proposes prompt improvements and accepts them only when a held-out eval set improves.

## Exit self-test
1. What exactly is saved at a checkpoint, and what do you need to resume a run?
2. A node sends an email and then calls interrupt. What goes wrong on resume, and how do you fix it?
3. When is a swarm better than one agent, and what extra do you need to run a fleet of agents?
4. How do you reduce bias in an LLM judge?
5. What safeguards stop a self-improvement loop from degrading the system?
