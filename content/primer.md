## Background knowledge
- **Python, async and Pydantic** (likely strong): Typed Python, async/await, dataclasses or Pydantic models, packaging with uv or pip. Every framework here is Python-first. Check: can you write an async function that calls an HTTP API with a timeout and validates the JSON with a Pydantic model?
- **HTTP, REST and JSON** (likely strong): Methods, status codes, headers, retries and idempotency, webhooks. Tools, MCP servers and gateways are all HTTP underneath. Check: when is a retry safe, and what makes a POST idempotent?
- **OAuth2, OIDC and permissions** (ramp up if rusty): Authentication versus authorisation, tokens and scopes, service accounts versus acting as a user. Gateways and agent identity rely on it. Check: how does a user's identity reach a tool call three hops away?
- **SQL and Postgres** (likely strong): Indexes, joins, transactions, JSONB. pgvector adds a vector column and nearest-neighbour search, and LangGraph checkpointers store state in Postgres. Check: what does an index on a vector column trade away?
- **Docker and the Linux shell** (likely strong): Build and run a container, environment variables, logs. AgentCore Runtime deploys containers. Check: how do you pass a secret to a container without baking it into the image?
- **AWS basics** (build up alongside your Solutions Architect study): IAM roles and policies, VPC, S3, Lambda, CloudWatch, KMS. Check: what is the difference between an identity-based and a resource-based policy?
- **Git and CI** (likely strong): Branches, pull requests, running tests on every push. ADLC and eval gates depend on it. Check: how would you block a merge when an eval score drops?
- **LLM basics** (new): Tokens, context window, temperature, system versus user messages, stop reasons, embeddings as vectors. Check: why do long prompts cost more and sometimes answer worse?
- **Basic statistics for evals** (ramp up): Sample size, accuracy versus precision and recall, why 10 test cases prove little, variance between runs. Check: your score moved from 82 to 85 on 40 cases. Is that real?
- **Security thinking** (ramp up): Least privilege, injection bugs (SQL injection is the older cousin of prompt injection), secrets handling, threat modelling. Check: name the assets, the attacker and the entry points for a support-ticket agent.
- **Consulting basics** (new): Discovery interviews, one-page scopes, demos, status notes, handling a sceptical stakeholder. Check: how would you learn what a customer's workflow really is in two interviews?

## Topic 1: AI Architect and FDE skills, with a roadmap
module: 1
prereqs: Backend engineering experience; willingness to talk with non-technical users.
idea: An FDE is an engineer embedded with a customer who builds, deploys and operates AI systems in the customer's real environment. An AI Architect designs the whole system and owns the trade-offs. The skills overlap, and the FDE adds heavy customer contact.
1. Collect five FDE or AI Architect job descriptions and list every skill they name.
2. Group them into backend, LLM apps, agents, evals, security, cloud deployment, and discovery and communication.
3. Score yourself 1 to 5 on each group, honestly.
4. Pick the three lowest and attach them to modules in this plan.
5. Re-score at the end of each module.
remember: The job is outcomes in a customer's environment, not clever demos. Production skill and communication carry as much weight as model knowledge.
check: Which three skills would a customer notice first if you lacked them?

## Topic 2: Claude Code and the Agentic Development Lifecycle (ADLC)
module: 1
prereqs: Git, a terminal, a test framework.
idea: In the ADLC, agents write much of the code while humans set intent, review and own the outcome. Knowledge lives in files the agent reads, and rules that must always hold are enforced by hooks.
1. Write intent.md: what is wanted, why, and the constraints.
2. Write CLAUDE.md: build and test commands, conventions, and things never to do.
3. Ask the agent for a plan and review it before any code.
4. Have it write tests first, then the implementation, in small steps.
5. Add hooks for the non-negotiables (tests must pass before commit, no secrets in diffs).
6. Read every diff yourself, then merge. The agent proposes, you own it.
remember: A skill makes good behaviour likely. A hook makes it certain. Use hooks for rules that must always hold.
check: What would you refuse to merge even if the tests pass?

## Topic 3: Harness Engineering (LangChain, Deep Agents, Claude Agent SDK)
module: 2
prereqs: The tool use loop from Module 1; Python.
idea: An agent is a model plus a harness, which is everything around the model: loop, tools, context handling, permissions and orchestration. Harness engineering is designing that deliberately. LangChain create_agent is a minimal harness, LangGraph is the runtime underneath, and Deep Agents bundles planning, a virtual filesystem, subagents and memory. The Claude Agent SDK is Anthropic's harness as a library.
1. Write the bare loop once so you know what frameworks hide (below).
2. Add tools with clear names and short, useful results.
3. Add context management: offload big results to files, summarise old turns.
4. Add a step limit and a human approval gate for risky actions.
5. Rebuild it in a framework and compare control, debugging and lines of code.
```
while not done and steps < MAX_STEPS:
    reply = model(messages, tools)
    if reply.tool_calls:
        for call in reply.tool_calls:
            messages.append(run_tool(call))   # your code, with permission checks
    else:
        done = True
```
remember: Choose the lightest harness that meets the need. Frameworks save time until you must debug them.
check: What does a harness do that the model cannot do for itself?

## Topic 4: Choosing frontier, open-source and local LLMs
module: 2
prereqs: Tokens, pricing per million tokens, basic latency measurement.
idea: No model is best everywhere. You choose on four axes: intelligence on your task, speed, token cost and privacy. Local and open-weight models cost nothing per token but need hardware and care, and every lab here can run free.
1. Collect 30 real cases with the right answers.
2. Run a frontier model, an open-weight model and a local model on them.
3. Record accuracy, latency, cost per 1,000 tasks, and whether data may leave the customer's network.
4. Route: easy steps to cheap models, hard steps to the strongest, with a fallback.
5. Re-run the comparison when a new model arrives.
remember: Test on the customer's documents. Leaderboards do not predict your task.
check: When is a slower local model the right answer?

## Topic 5: Evals and observability in Langfuse
module: 3
prereqs: Testing habits and logging; a little statistics.
idea: An eval is a repeatable test for an AI system. A trace is a recorded run showing every model and tool call. Together they turn opinions about quality into numbers that drive design decisions and customer reporting.
1. Build a dataset of 50 or more cases, including nasty ones.
2. Define graders: code checks first, then an LLM judge calibrated against human grades.
3. Trace every run with tokens, latency and cost.
4. Run experiments on two architecture options and compare scores side by side.
5. Log the decision and the numbers. Add a business metric next to accuracy.
6. Run evals in CI and watch production traces for new failure types.
remember: Small differences on small sets are noise. Grow the set from every real failure.
check: Which result would make you switch from a workflow to an agent?

## Topic 6: Long-term memory with Agentic RAG over MCP
module: 3
prereqs: Embeddings, SQL, MCP basics.
idea: Agentic RAG lets the agent decide when and what to retrieve. Memory is retrieval over things the agent stored earlier. Exposing search, remember and forget as MCP tools on a vector store gives any compatible agent the same memory.
1. Chunk documents by structure and embed them into pgvector with metadata.
2. Add hybrid search (keywords plus vectors) and reranking.
3. Wrap search, remember and forget as MCP tools.
4. Give the agent clear tool descriptions so it retrieves when needed and not on every turn.
5. Scope memory per user or tenant, add timestamps and expiry, allow deletion.
remember: Memory is a data store with privacy duties, not a notebook the model owns.
check: How do you stop one user's memories reaching another?

## Topic 7: LangGraph durable state, crash recovery and human in the loop
module: 4
prereqs: Python, state machines, Postgres.
idea: A LangGraph workflow is nodes updating shared state. With a checkpointer, state is saved at each step under a thread ID, so a run can resume after a crash, and interrupt can pause the run until a human answers.
1. Define a typed state and the nodes that update it.
2. Compile the graph with a durable (Postgres) checkpointer.
3. Run with a thread_id so the run can be found again.
4. Call interrupt inside a node to ask a human, then resume with Command(resume=...).
5. Kill the process mid-run and resume to prove recovery.
```
from langgraph.types import interrupt, Command

def approve(state):
    ok = interrupt({"question": "Send this email?", "draft": state["draft"]})
    return {"approved": ok}

cfg = {"configurable": {"thread_id": "claim-123"}}
graph.invoke(inputs, config=cfg)               # runs until interrupt
graph.invoke(Command(resume=True), config=cfg) # human approved, continue
```
remember: On resume the node restarts from its beginning, so side effects must come after the interrupt or be idempotent.
check: What breaks if the checkpointer is in memory only?

## Topic 8: Agent swarms, LLM as a judge and recursive self-improvement
module: 4
prereqs: Evals from Module 3; LangGraph basics.
idea: A swarm is an orchestrator splitting work across parallel worker agents. A judge is a model scoring outputs against a rubric. Self-improvement means the system proposes changes to its own prompts or harness and keeps them only if a held-out eval improves.
1. Start with one agent and measure it. Add workers only for work that parallelises.
2. Give each worker its own clean context and a narrow brief.
3. Write a judge rubric and calibrate it against human grades.
4. Let the system propose a change, test it on a held-out set, and accept only real gains.
5. Require human approval before anything reaches production.
remember: More agents mean more cost and noise. Self-improvement without a held-out test just overfits.
check: How could an improvement loop learn to game its own judge?

## Topic 9: Leading client initiatives, governance and responsible AI
module: 6
prereqs: Consulting basics; Module 3 metrics.
idea: Technical delivery is half the job. You lead from discovery through measurable results to governance and handover, so the customer can run and trust the system.
1. Run discovery on the workflow, not the technology, and agree one success metric and baseline.
2. Scope a thin first slice with a one-page scope and non-goals.
3. Run a risk assessment: data protection, bias and error testing, human oversight, incident owner.
4. Report weekly with the metric, what changed and what is next.
5. Hand over with a runbook, eval suite, architecture diagram and training.
remember: If you cannot state the metric, you are not ready to build.
check: What belongs in a governance pack for a claims-triage agent?

## Topic 10: Securing agents: prompt injection, the lethal trifecta, guardrails, AI gateways
module: 5
prereqs: Least privilege and injection bugs; HTTP APIs.
idea: Models follow instructions found in the content they read. The lethal trifecta is an agent with access to private data, exposure to untrusted content and a way to communicate externally, which lets an attacker steal the data. The strongest defence is to break the combination, backed by policies enforced outside the model and a gateway for logging, limits and redaction.
1. List the agent's data, inputs and outbound channels.
2. Mark which trifecta legs it has.
3. Remove or isolate one leg: no outbound channel, or untrusted content in a separate agent with no data, or human approval before anything leaves.
4. Give each tool its own narrow credential.
5. Put policy checks and an AI gateway outside the model, then test with real attack cases.
remember: A rule written only as a prompt is a suggestion. Enforce it in code or policy.
check: Which leg is cheapest to remove for an email-reading assistant?

## Topic 11: Data and integration architecture: enterprise context layer and MCP gateway
module: 5
prereqs: APIs, OAuth/OIDC, data modelling.
idea: Agents need consistent business meaning and safe access to many systems. An enterprise context layer provides governed definitions, catalogue, access rules and lineage. An MCP gateway is the single door to MCP servers, handling authentication, allow-lists, rate limits and audit.
1. Inventory the systems and data the agent needs and who owns each.
2. Define the key business terms once, in the context layer.
3. Choose integration patterns per system: API, events, change capture, views, file drops.
4. Put MCP servers behind a gateway with an approved registry and per-user permissions.
5. Carry the user's identity through every hop and log each call.
remember: Permissions must follow the user all the way down, or the agent becomes a back door.
check: Why do agents give different answers to the same business question without a context layer?

## Topic 12: Deploying on AWS Bedrock AgentCore (Runtime, Gateway, Policy, Memory)
module: 6
prereqs: AWS IAM, containers, optionally Terraform or CDK.
idea: AgentCore is a managed platform for running agents. Runtime hosts them serverlessly, Gateway turns APIs and functions into tools, Memory keeps context, Identity handles who the agent acts as, and Policy applies deterministic Cedar rules outside the agent. Policy launched in preview, so check its status.
1. Package your LangGraph agent so Runtime can run it.
2. Deploy it to Runtime and call it with a session per user.
3. Register tools through Gateway rather than hard-coding endpoints.
4. Add Memory scoped per user and session.
5. Attach Policy rules that allow or block specific actions.
6. Send traces and logs to CloudWatch or Langfuse, define it all as code, and write the runbook.
remember: Managed does not mean unreviewed. You still own the threat model and the metric.
check: Why put an action rule in Policy instead of the system prompt?

## Glossary
- **Token:** A chunk of text the model reads or writes. You pay and wait per token.
- **Context window:** The most text a model can consider at once.
- **Embedding:** A vector of numbers that represents meaning, so similar texts sit close together.
- **RAG:** Retrieval-augmented generation: fetch relevant text, then have the model answer from it.
- **Tool call:** A model's request for your code to run a function and return the result.
- **MCP:** Model Context Protocol, a standard way to offer tools and data to agents.
- **Harness:** Everything around the model that makes it an agent: loop, tools, context, safety.
- **ADLC:** Agentic Development Lifecycle, software delivery where agents write much of the code under human review.
- **Hook:** A deterministic rule that runs on an agent action and can allow, ask or block it.
- **Checkpoint:** A saved snapshot of workflow state that a run can resume from.
- **Thread ID:** The key that identifies one run's saved state.
- **Interrupt:** A pause in a workflow that waits for a human answer.
- **Idempotent:** Safe to run twice with the same result as running once.
- **Eval:** A repeatable test that scores an AI system on a set of cases.
- **LLM judge:** A model that grades another model's output against a rubric.
- **Trace:** A recorded run showing each model call, tool call, time and cost.
- **Prompt injection:** Hidden instructions in content that the model follows as if they were yours.
- **Lethal trifecta:** Private data, untrusted content and external communication in one agent.
- **Guardrail:** A check on inputs, outputs or actions that limits what an agent can do.
- **AI gateway:** A layer in front of models handling authentication, limits, logging and redaction.
- **Swarm:** An orchestrator with many parallel worker agents.
- **Fleet:** Many deployed agents managed together.
- **Cedar:** The open-source policy language AgentCore Policy uses for allow and deny rules.
