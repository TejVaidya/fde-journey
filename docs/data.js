window.MODULES = [
 {
  "id": 1,
  "title": "Role, foundations and Claude Code (ADLC)",
  "weeks": "Weeks 1-3",
  "outcome": "Know exactly what an AI Architect and FDE are paid to do, call an LLM API reliably, and ship faster with Claude Code without giving up accountability for the result.",
  "covers": "Topics 1 and 2: AI Architect and FDE skills with a roadmap; Claude Code and the Agentic Development Lifecycle",
  "lab": "Build the structured-extraction FastAPI service with Claude Code under ADLC rules. Write intent.md and CLAUDE.md first, add tests before code, add a hook that blocks commits when tests fail, and review every diff yourself. Keep a log of agent changes you accepted and rejected. Also fill in a skills gap scorecard against the FDE skills list and turn it into your own plan.",
  "concepts": [
   {
    "term": "FDE and AI Architect skills",
    "desc": "An FDE is embedded with a customer to build, deploy and operate AI systems in their environment. An AI Architect designs the overall system and its trade-offs. Both need production engineering, LLM and agent skills, integration and security knowledge, and strong customer communication."
   },
   {
    "term": "Skills gap scorecard",
    "desc": "Rate yourself 1 to 5 on each skill area (backend, LLM apps, agents, evals, security, cloud deployment, discovery and communication) and plan study time against the lowest scores."
   },
   {
    "term": "Tokens and context window",
    "desc": "You pay and wait per token. The window is the model's working memory, and very long inputs make it miss details in the middle."
   },
   {
    "term": "Structured output and tool use",
    "desc": "Define a schema or a tool, validate with Pydantic, and retry with the validation error fed back. The model asks for a tool call and your code runs it."
   },
   {
    "term": "Cost and latency levers",
    "desc": "Streaming, prompt caching (keep the stable prefix first), batch APIs, and smaller models for easy steps."
   },
   {
    "term": "Agentic Development Lifecycle (ADLC)",
    "desc": "A way of building software where agents write much of the code and humans set intent, review and own the outcome. Each stage leaves an artifact the next stage reads, and the commit history becomes the audit trail."
   },
   {
    "term": "intent.md and CLAUDE.md",
    "desc": "intent.md records what is wanted, why, and under what constraints, in plain words and under version control. CLAUDE.md holds project knowledge the agent reads each session: build commands, conventions, things never to do."
   },
   {
    "term": "Skills, hooks and permissions in Claude Code",
    "desc": "A skill makes a good behaviour likely. A hook is deterministic and can allow, ask or block an action. Use a hook for anything that must always hold."
   },
   {
    "term": "Staying accountable",
    "desc": "The agent proposes, you own the merge. Read every diff, run the tests yourself, keep changes small, and never accept code you cannot explain to the customer."
   }
  ],
  "failures": [
   "Invented fields or values that look valid but are wrong.",
   "Output cut off at max_tokens and parsed as if complete.",
   "A large agent-written diff is merged after a skim, and nobody can explain how it works.",
   "CLAUDE.md goes stale, so the agent follows old conventions.",
   "Rules that must always hold are written as prompts instead of hooks, so they are sometimes ignored."
  ],
  "resources": [
   "Udemy FDE course: the sections on the FDE role and roadmap, and on Claude Code and the ADLC (the AI-native SDLC).",
   "Anthropic Academy: AI Fluency; Claude Code in Action; Building with the Claude API.",
   "Anthropic prompt engineering overview: https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview",
   "What an FDE does: https://www.datacamp.com/blog/what-is-forward-deployed-engineer",
   "The seven skills of an FDE: https://www.fullstack.com/blog/the-seven-skills-that-define-a-forward-deployed-engineer"
  ],
  "labText": "Build the structured-extraction FastAPI service with Claude Code under ADLC rules. Write intent.md and CLAUDE.md first, add tests before code, add a hook that blocks commits when tests fail, and review every diff yourself. Keep a log of agent changes you accepted and rejected. Also fill in a skills gap scorecard against the FDE skills list and turn it into your own plan.",
  "questions": [
   "Describe the difference between an FDE and an AI Architect, and name your three biggest skill gaps for each.",
   "Why does a changing timestamp at the start of a system prompt hurt prompt caching?",
   "What goes in intent.md and CLAUDE.md, and why are they better than a long chat history?",
   "When do you use a skill and when a hook in Claude Code?",
   "The agent produced a 600-line diff that passes tests. What do you do before it merges?"
  ]
 },
 {
  "id": 2,
  "title": "Agent harnesses and choosing models",
  "weeks": "Weeks 4-6",
  "outcome": "Design the harness around a model on purpose, build the same agent in three frameworks, and choose a model for a customer using evidence on intelligence, speed, cost and privacy.",
  "covers": "Topics 3 and 4: Harness Engineering with LangChain, Deep Agents and the Claude Agent SDK; choosing frontier, open-source and local LLMs",
  "lab": "Build one task agent three ways: a raw loop with the Claude Agent SDK, LangChain create_agent, and Deep Agents. Compare them in a table (lines of code, control, debugging, context handling, human approval). Then run a model bake-off on 30 real cases across a frontier model, an open-weight model and a local model, measuring accuracy, latency, cost per 1,000 tasks and privacy fit.",
  "concepts": [
   {
    "term": "Agent = model + harness",
    "desc": "The harness is everything except the model: the loop, tools, context handling, safety controls, orchestration and extension points. Harness engineering is designing and improving that runtime."
   },
   {
    "term": "Workflow or agent",
    "desc": "A workflow follows code paths you wrote; an agent decides its own next step. Start simple and add autonomy only when the task needs it. Know the five patterns: prompt chaining, routing, parallelisation, orchestrator-workers, evaluator-optimiser."
   },
   {
    "term": "Tool design",
    "desc": "Few tools with clear names. The description is a prompt. Return short results and error messages that tell the model what to try next."
   },
   {
    "term": "Frameworks, runtimes and harnesses",
    "desc": "LangChain gives building blocks and a minimal create_agent harness. LangGraph is the graph runtime underneath. Deep Agents is an opinionated harness on top, bundling planning, a virtual filesystem, subagents and memory."
   },
   {
    "term": "Deep Agents capabilities",
    "desc": "A planning tool, a virtual filesystem for offloading context, subagents for context isolation, long-term memory across threads, skills and human-in-the-loop approval."
   },
   {
    "term": "Claude Agent SDK",
    "desc": "Anthropic's harness, the same loop, tools and context handling that power Claude Code, available as a library. Know how it differs from Deep Agents in control, built-ins and model choice."
   },
   {
    "term": "Context management",
    "desc": "Offload large tool results to files, summarise old turns, keep a stable prefix for caching, and give subagents their own clean context."
   },
   {
    "term": "Choosing a model",
    "desc": "Compare frontier, open-weight and local models on four axes: intelligence on your task, speed, token cost, and privacy or data-residency needs. Test on your own cases, not leaderboards."
   },
   {
    "term": "Routing and fallbacks",
    "desc": "Send easy steps to small cheap models and hard steps to frontier models, and keep a fallback when a provider is down. Watch licence terms and hosting cost for open-weight models."
   },
   {
    "term": "Free and local options",
    "desc": "Every lab can run at no cost. Use free tiers, open-weight models, and local inference with Ollama or vLLM, and swap in a paid frontier model only where the bake-off shows it is needed."
   }
  ],
  "failures": [
   "Too many similar tools, so the agent picks the wrong one.",
   "Tool errors swallowed, so the agent carries on as if it worked.",
   "A big framework hides the loop, and nobody on the team can debug it.",
   "A model chosen from a benchmark that does not match the customer's documents.",
   "A local model that is cheap per token but too slow or too weak for the real task."
  ],
  "resources": [
   "Udemy FDE course: the sections on harness engineering, the Claude Agent SDK, LangChain Deep Agents, and local inference and free models.",
   "Deep Agents overview: https://docs.langchain.com/oss/python/deepagents/overview",
   "Anthropic's \"Building effective agents\" article and the Claude Agent SDK docs.",
   "Anthropic Academy: Introduction to MCP; Introduction to Agent Skills.",
   "Ollama or vLLM docs for running open-weight models locally."
  ],
  "labText": "Build one task agent three ways: a raw loop with the Claude Agent SDK, LangChain create_agent, and Deep Agents. Compare them in a table (lines of code, control, debugging, context handling, human approval). Then run a model bake-off on 30 real cases across a frontier model, an open-weight model and a local model, measuring accuracy, latency, cost per 1,000 tasks and privacy fit.",
  "questions": [
   "Explain \"agent = model + harness\" and name five parts of a harness.",
   "A customer wants \"an agent\" for invoice matching. How do you decide between a workflow and an agent?",
   "When would you pick Deep Agents over plain LangChain or the Claude Agent SDK, and when not?",
   "A bank says documents cannot leave its network. Which model options remain, and what do you test first?",
   "How do you present a model choice to a customer so it survives their questions on cost and quality?"
  ]
 },
 {
  "id": 3,
  "title": "Evals, observability and agentic memory",
  "weeks": "Weeks 7-9",
  "outcome": "Measure agents with evals and traces, let the numbers drive architecture decisions, and give agents long-term memory through retrieval tools exposed over MCP.",
  "covers": "Topics 5 and 6: evals and observability in Langfuse; long-term memory with Agentic RAG over MCP and vector datastores",
  "lab": "Instrument your Module 2 agent with Langfuse. Build a 50-case dataset, run experiments on at least two architecture options, and make one design decision from the results. Add a business-outcome metric to the dashboard. Then build an MCP server over pgvector that offers search, remember and forget tools, and let the agent decide when to retrieve.",
  "concepts": [
   {
    "term": "Eval set",
    "desc": "50 or more real cases with expected outcomes, split into easy, typical and nasty. Grow it from every production failure."
   },
   {
    "term": "Graders",
    "desc": "Code checks and exact match first, then an LLM judge for open-ended answers. Calibrate the judge against cases you graded by hand."
   },
   {
    "term": "Tracing in Langfuse",
    "desc": "Record each run as a trace with spans for model calls and tool calls, plus tokens, latency and cost. Traces show where an agent wasted steps or failed."
   },
   {
    "term": "Datasets and experiments",
    "desc": "Store test cases as a dataset, run each architecture or prompt version against it, and compare scores side by side before you decide."
   },
   {
    "term": "Evals drive architecture",
    "desc": "Use results to choose: single agent or workflow, which model per step, how many tools, whether retrieval helps. Record the decision and the numbers in a short decision log."
   },
   {
    "term": "Business outcomes",
    "desc": "Track what the customer cares about (minutes saved per case, cost per resolved ticket, error rate) next to technical scores, and report both."
   },
   {
    "term": "Agentic RAG",
    "desc": "The agent decides when to retrieve, what to ask for, and whether to retry with a better query, instead of a fixed retrieve-then-generate pipeline. Hybrid search and reranking still matter."
   },
   {
    "term": "Memory over MCP",
    "desc": "Expose search, remember and forget as MCP tools backed by a vector store such as pgvector, so any compatible agent can use the same memory."
   },
   {
    "term": "Memory design",
    "desc": "Separate short-term (the thread) from long-term (across threads). Scope memories per user or tenant, add timestamps and expiry, and let users view and delete what is stored."
   }
  ],
  "failures": [
   "An eval set that is too clean, so scores look great and users still complain.",
   "An LLM judge that rewards fluent wrong answers.",
   "Traces that capture customer PII with no retention rule.",
   "The agent retrieves on every turn, or never, because tool descriptions are vague.",
   "Stale or wrong memories that the agent trusts, or memories leaking across users."
  ],
  "resources": [
   "Udemy FDE course: the sections on evals and observability, and on Agentic RAG and memory over MCP.",
   "Langfuse docs: tracing, datasets, experiments and scores. https://langfuse.com/docs",
   "Ragas docs for retrieval and faithfulness metrics; pgvector README.",
   "Anthropic Academy: MCP: Advanced Topics.",
   "Anthropic's contextual retrieval write-up."
  ],
  "labText": "Instrument your Module 2 agent with Langfuse. Build a 50-case dataset, run experiments on at least two architecture options, and make one design decision from the results. Add a business-outcome metric to the dashboard. Then build an MCP server over pgvector that offers search, remember and forget tools, and let the agent decide when to retrieve.",
  "questions": [
   "How do you check that an LLM judge can be trusted?",
   "Your change lifts the average score but breaks two important cases. What does your process do?",
   "Which business metric would you show a customer next to accuracy, and how do you measure it?",
   "How does agentic RAG differ from a fixed RAG pipeline, and when is the extra complexity worth it?",
   "How do you stop one user's memories reaching another, and let a user delete theirs?"
  ]
 },
 {
  "id": 4,
  "title": "Production workflows and scaling",
  "weeks": "Weeks 10-12",
  "outcome": "Build agent workflows that survive crashes and wait for humans, then scale and improve them safely with multiple agents, judges and eval-gated self-improvement.",
  "covers": "Topics 7 and 8: production LangGraph workflows with durable state, crash recovery and human in the loop; agent swarms, LLM as a judge and recursive self-improvement",
  "lab": "Build a LangGraph workflow with a Postgres checkpointer and an approval step using interrupt. Prove recovery by killing the process mid-run and resuming from the same thread. Then add an orchestrator with three worker agents, an LLM judge scoring outputs, and a loop that proposes prompt improvements and accepts them only when a held-out eval set improves.",
  "concepts": [
   {
    "term": "Graph state",
    "desc": "A LangGraph workflow is nodes that read and update a shared state, joined by edges. Keep state small, typed and serialisable."
   },
   {
    "term": "Checkpointers and threads",
    "desc": "Compile the graph with a checkpointer and give each run a thread_id. State is saved at each step, so a run can resume from its last checkpoint after a crash."
   },
   {
    "term": "Durability modes",
    "desc": "Choose how often state is saved. Saving more often is safer and slower. Pick per workflow and test the crash case."
   },
   {
    "term": "Human in the loop with interrupt",
    "desc": "interrupt pauses the graph and saves state, and Command(resume=...) continues with the human's answer. Use it for approvals, edits and missing information."
   },
   {
    "term": "Resume semantics",
    "desc": "On resume the node restarts from its beginning. Put side effects after the interrupt or make them idempotent, and avoid non-deterministic loops around interrupts."
   },
   {
    "term": "Checkpointer versus store",
    "desc": "A checkpointer holds one thread's state. A store holds information across threads. Use a durable database in production, not in-memory saving."
   },
   {
    "term": "Agent teams, swarms and fleets",
    "desc": "A team is a few specialised agents on one task. A swarm is an orchestrator splitting work across many parallel workers with separate contexts, good for breadth (research, many documents) and not for tasks one agent handles well. A fleet is many deployed agents managed together, with versioning, monitoring and cost limits."
   },
   {
    "term": "LLM as a judge",
    "desc": "A model scores outputs against a rubric. Calibrate it against human grades, randomise answer order, and watch for bias toward long answers or its own style."
   },
   {
    "term": "Recursive self-improvement",
    "desc": "Let the system propose changes to prompts, tools or harness, and accept a change only if it improves a held-out eval set with no regression. A human approves anything that touches production."
   }
  ],
  "failures": [
   "Non-idempotent side effects (a payment, an email) repeated after a resume.",
   "State that grows until checkpoints are slow or too large.",
   "In-memory checkpointing that loses everything in a real crash.",
   "A swarm that multiplies cost and noise without improving results.",
   "Self-improvement that overfits the eval set, or a judge that the improvement loop learns to game."
  ],
  "resources": [
   "Udemy FDE course: the sections on durable state and human in the loop with LangGraph, agent teams, swarms and fleets, and recursive self-improvement.",
   "LangGraph durable execution: https://docs.langchain.com/oss/python/langgraph/durable-execution",
   "LangGraph interrupts: https://docs.langchain.com/oss/python/langgraph/interrupts",
   "Anthropic's article on how its multi-agent research system was built.",
   "DeepLearning.AI courses on LangGraph and agentic workflows."
  ],
  "labText": "Build a LangGraph workflow with a Postgres checkpointer and an approval step using interrupt. Prove recovery by killing the process mid-run and resuming from the same thread. Then add an orchestrator with three worker agents, an LLM judge scoring outputs, and a loop that proposes prompt improvements and accepts them only when a held-out eval set improves.",
  "questions": [
   "What exactly is saved at a checkpoint, and what do you need to resume a run?",
   "A node sends an email and then calls interrupt. What goes wrong on resume, and how do you fix it?",
   "When is a swarm better than one agent, and what extra do you need to run a fleet of agents?",
   "How do you reduce bias in an LLM judge?",
   "What safeguards stop a self-improvement loop from degrading the system?"
  ]
 },
 {
  "id": 5,
  "title": "Security and enterprise architecture",
  "weeks": "Weeks 13-15",
  "outcome": "Threat-model an agent, break the lethal trifecta by design, and draw the data and integration architecture an enterprise will approve.",
  "covers": "Topics 10 and 11: securing agents against prompt injection and the lethal trifecta; data and integration architecture with an enterprise context layer and MCP gateway",
  "lab": "Threat-model your Module 4 agent and mark which of the three trifecta legs it has. Remove or isolate at least one leg. Put an AI gateway and a policy check in front of the model and tools, then run 20 prompt-injection and exfiltration test cases and record which defence stopped each. Finish with an architecture diagram and design doc for an enterprise context layer and MCP gateway for a fictional customer.",
  "concepts": [
   {
    "term": "Prompt injection",
    "desc": "Instructions hidden in content the model reads, which it may follow as if they came from the user. The root problem is mixing trusted and untrusted content in one context."
   },
   {
    "term": "The lethal trifecta",
    "desc": "An agent that has access to private data, is exposed to untrusted content, and can communicate externally can be tricked into sending the data to an attacker. The reliable defence is to avoid having all three together."
   },
   {
    "term": "Breaking the trifecta",
    "desc": "Remove the external channel, run untrusted content in a separate agent with no private data or tools, or require human approval before anything leaves the system."
   },
   {
    "term": "Least privilege",
    "desc": "Give each tool its own narrow credential and scope. Never give one agent one broad key."
   },
   {
    "term": "Guardrails and policies",
    "desc": "Input and output checks, allow-lists of actions, and deterministic policy rules enforced outside the model so a clever prompt cannot talk its way past them."
   },
   {
    "term": "AI gateway",
    "desc": "A single layer in front of models that handles authentication, rate limits, cost budgets, logging, PII redaction, model routing and provider fallback."
   },
   {
    "term": "Enterprise context layer",
    "desc": "A governed layer that gives agents consistent business meaning and data: a catalogue, definitions, access rules and lineage, so agents do not guess what \"active customer\" means."
   },
   {
    "term": "MCP gateway",
    "desc": "A central entry point for MCP servers that handles authentication, tool allow-lists, per-user permissions, rate limits, audit logs and a registry of approved servers."
   },
   {
    "term": "Integration patterns",
    "desc": "APIs, events, change data capture, database views and file drops. Plan for legacy systems, data quality, and permissions that must follow the user through every hop."
   }
  ],
  "failures": [
   "An agent reads email or tickets, holds customer data, and can send messages, so one poisoned message exfiltrates records.",
   "Defences written only as prompt text, which attackers bypass.",
   "One broad service credential shared by every tool.",
   "MCP servers installed from anywhere with no review or logging.",
   "Agents querying raw tables and giving different answers to the same business question."
  ],
  "resources": [
   "Udemy FDE course: the sections on responsible AI, security and guardrails, AI gateways and enterprise context layers.",
   "The lethal trifecta for AI agents: https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/",
   "OWASP Top 10 for LLM Applications.",
   "Anthropic docs on mitigating prompt injection and jailbreaks.",
   "Your Solutions Architect study for IAM, networking and data architecture."
  ],
  "labText": "Threat-model your Module 4 agent and mark which of the three trifecta legs it has. Remove or isolate at least one leg. Put an AI gateway and a policy check in front of the model and tools, then run 20 prompt-injection and exfiltration test cases and record which defence stopped each. Finish with an architecture diagram and design doc for an enterprise context layer and MCP gateway for a fictional customer.",
  "questions": [
   "Name the three legs of the lethal trifecta and give an example agent that has all three.",
   "Give three ways to break the trifecta without making the agent useless.",
   "Why must policy checks live outside the model?",
   "What does an AI gateway give a customer that direct API calls do not?",
   "Sketch an MCP gateway and enterprise context layer, and say how a user's permissions travel through them."
  ]
 },
 {
  "id": 6,
  "title": "Deploy on AgentCore and lead the engagement",
  "weeks": "Weeks 16-19",
  "outcome": "Deploy a LangGraph agent swarm on AWS Bedrock AgentCore as an enterprise-grade product, and lead the customer engagement from discovery to handover with metrics, governance and a clear case study.",
  "covers": "Topics 12 and 9: deploying LangGraph agents with AWS Bedrock AgentCore Runtime, Gateway, Policy and Memory; leading AI initiatives from discovery and metrics to governance, responsible AI and handover",
  "lab": "Capstone: an enterprise-grade product for a fictional customer, built as a LangGraph agent swarm and deployed on AgentCore Runtime. Write a discovery brief with the success metric first. Use Gateway for tools, Memory for context, Policy rules, evals and tracing, human approval for risky steps, and an AI gateway in front of the models. Deliver a governance and responsible-AI pack, a runbook and handover plan, a 5-minute demo recording, a 1,000-word case study, and two recorded mock customer sessions.",
  "concepts": [
   {
    "term": "AgentCore Runtime",
    "desc": "Serverless hosting for agents built with any framework or model. Package the LangGraph agent, deploy it, and call it per user session. Know how sessions, scaling and VPC connectivity work."
   },
   {
    "term": "AgentCore Gateway",
    "desc": "Turns APIs and Lambda functions into tools that agents call through one managed endpoint, and fronts MCP servers. It is where tool authentication and access control live."
   },
   {
    "term": "AgentCore Memory",
    "desc": "Managed short-term and long-term memory that works with LangGraph and LangChain. Scope it per user and session, and understand what is stored."
   },
   {
    "term": "AgentCore Policy",
    "desc": "Deterministic rules, written in the Cedar policy language, that allow or block agent actions outside the agent's own code. Check current availability, because Policy launched in preview."
   },
   {
    "term": "Identity and observability",
    "desc": "Use AgentCore Identity for who the agent acts as, and send traces and logs to CloudWatch or Langfuse so you can debug and audit."
   },
   {
    "term": "Deployment as code",
    "desc": "Define Runtime, Gateway, Memory and IAM roles in Terraform or CDK, keep secrets out of the repo, and plan rollbacks."
   },
   {
    "term": "Discovery and success metric",
    "desc": "Ask about the workflow, not the technology. Agree one business metric (minutes per claim, cost per case) and a baseline before building."
   },
   {
    "term": "Governance and responsible AI",
    "desc": "Risk assessment, data protection obligations (such as India's DPDP Act or GDPR), human oversight rules, bias and error testing, audit logs, and an owner for incidents."
   },
   {
    "term": "Handover",
    "desc": "Runbook, architecture diagram, on-call notes, eval suite, a training session, and a plan for who tunes the system after you leave."
   }
  ],
  "failures": [],
  "resources": [
   "Udemy FDE course: the sections on agents in production on AWS Bedrock AgentCore, and the capstone project.",
   "AgentCore overview: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html",
   "AgentCore Memory through a gateway: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-gateway-connector.html",
   "The Mom Test by Rob Fitzpatrick for discovery interviews.",
   "Your AWS Solutions Architect course for IAM and networking."
  ],
  "labText": "Capstone: an enterprise-grade product for a fictional customer, built as a LangGraph agent swarm and deployed on AgentCore Runtime. Write a discovery brief with the success metric first. Use Gateway for tools, Memory for context, Policy rules, evals and tracing, human approval for risky steps, and an AI gateway in front of the models. Deliver a governance and responsible-AI pack, a runbook and handover plan, a 5-minute demo recording, a 1,000-word case study, and two recorded mock customer sessions.",
  "questions": [
   "What does each of AgentCore Runtime, Gateway, Memory and Policy do, and which would you put a customer's security review focus on?",
   "Why is a Policy rule safer than a prompt instruction for blocking an action?",
   "A customer says \"we want an AI assistant\". List your first five discovery questions.",
   "What goes in a governance and responsible-AI pack?",
   "What must a handover pack contain so the customer can run the system without you?"
  ]
 }
];
window.PRIMER = {
 "background": [
  {
   "area": "Python, async and Pydantic",
   "level": "likely strong",
   "text": "Typed Python, async/await, dataclasses or Pydantic models, packaging with uv or pip. Every framework here is Python-first.",
   "check": "can you write an async function that calls an HTTP API with a timeout and validates the JSON with a Pydantic model?"
  },
  {
   "area": "HTTP, REST and JSON",
   "level": "likely strong",
   "text": "Methods, status codes, headers, retries and idempotency, webhooks. Tools, MCP servers and gateways are all HTTP underneath.",
   "check": "when is a retry safe, and what makes a POST idempotent?"
  },
  {
   "area": "OAuth2, OIDC and permissions",
   "level": "ramp up if rusty",
   "text": "Authentication versus authorisation, tokens and scopes, service accounts versus acting as a user. Gateways and agent identity rely on it.",
   "check": "how does a user's identity reach a tool call three hops away?"
  },
  {
   "area": "SQL and Postgres",
   "level": "likely strong",
   "text": "Indexes, joins, transactions, JSONB. pgvector adds a vector column and nearest-neighbour search, and LangGraph checkpointers store state in Postgres.",
   "check": "what does an index on a vector column trade away?"
  },
  {
   "area": "Docker and the Linux shell",
   "level": "likely strong",
   "text": "Build and run a container, environment variables, logs. AgentCore Runtime deploys containers.",
   "check": "how do you pass a secret to a container without baking it into the image?"
  },
  {
   "area": "AWS basics",
   "level": "build up alongside your Solutions Architect study",
   "text": "IAM roles and policies, VPC, S3, Lambda, CloudWatch, KMS.",
   "check": "what is the difference between an identity-based and a resource-based policy?"
  },
  {
   "area": "Git and CI",
   "level": "likely strong",
   "text": "Branches, pull requests, running tests on every push. ADLC and eval gates depend on it.",
   "check": "how would you block a merge when an eval score drops?"
  },
  {
   "area": "LLM basics",
   "level": "new",
   "text": "Tokens, context window, temperature, system versus user messages, stop reasons, embeddings as vectors.",
   "check": "why do long prompts cost more and sometimes answer worse?"
  },
  {
   "area": "Basic statistics for evals",
   "level": "ramp up",
   "text": "Sample size, accuracy versus precision and recall, why 10 test cases prove little, variance between runs.",
   "check": "your score moved from 82 to 85 on 40 cases. Is that real?"
  },
  {
   "area": "Security thinking",
   "level": "ramp up",
   "text": "Least privilege, injection bugs (SQL injection is the older cousin of prompt injection), secrets handling, threat modelling.",
   "check": "name the assets, the attacker and the entry points for a support-ticket agent."
  },
  {
   "area": "Consulting basics",
   "level": "new",
   "text": "Discovery interviews, one-page scopes, demos, status notes, handling a sceptical stakeholder.",
   "check": "how would you learn what a customer's workflow really is in two interviews?"
  }
 ],
 "topics": [
  {
   "n": 1,
   "title": "AI Architect and FDE skills, with a roadmap",
   "module": 1,
   "prereqs": "Backend engineering experience; willingness to talk with non-technical users.",
   "idea": "An FDE is an engineer embedded with a customer who builds, deploys and operates AI systems in the customer's real environment. An AI Architect designs the whole system and owns the trade-offs. The skills overlap, and the FDE adds heavy customer contact.",
   "steps": [
    "Collect five FDE or AI Architect job descriptions and list every skill they name.",
    "Group them into backend, LLM apps, agents, evals, security, cloud deployment, and discovery and communication.",
    "Score yourself 1 to 5 on each group, honestly.",
    "Pick the three lowest and attach them to modules in this plan.",
    "Re-score at the end of each module."
   ],
   "code": "",
   "remember": "The job is outcomes in a customer's environment, not clever demos. Production skill and communication carry as much weight as model knowledge.",
   "check": "Which three skills would a customer notice first if you lacked them?"
  },
  {
   "n": 2,
   "title": "Claude Code and the Agentic Development Lifecycle (ADLC)",
   "module": 1,
   "prereqs": "Git, a terminal, a test framework.",
   "idea": "In the ADLC, agents write much of the code while humans set intent, review and own the outcome. Knowledge lives in files the agent reads, and rules that must always hold are enforced by hooks.",
   "steps": [
    "Write intent.md: what is wanted, why, and the constraints.",
    "Write CLAUDE.md: build and test commands, conventions, and things never to do.",
    "Ask the agent for a plan and review it before any code.",
    "Have it write tests first, then the implementation, in small steps.",
    "Add hooks for the non-negotiables (tests must pass before commit, no secrets in diffs).",
    "Read every diff yourself, then merge. The agent proposes, you own it."
   ],
   "code": "",
   "remember": "A skill makes good behaviour likely. A hook makes it certain. Use hooks for rules that must always hold.",
   "check": "What would you refuse to merge even if the tests pass?"
  },
  {
   "n": 3,
   "title": "Harness Engineering (LangChain, Deep Agents, Claude Agent SDK)",
   "module": 2,
   "prereqs": "The tool use loop from Module 1; Python.",
   "idea": "An agent is a model plus a harness, which is everything around the model: loop, tools, context handling, permissions and orchestration. Harness engineering is designing that deliberately. LangChain create_agent is a minimal harness, LangGraph is the runtime underneath, and Deep Agents bundles planning, a virtual filesystem, subagents and memory. The Claude Agent SDK is Anthropic's harness as a library.",
   "steps": [
    "Write the bare loop once so you know what frameworks hide (below).",
    "Add tools with clear names and short, useful results.",
    "Add context management: offload big results to files, summarise old turns.",
    "Add a step limit and a human approval gate for risky actions.",
    "Rebuild it in a framework and compare control, debugging and lines of code."
   ],
   "code": "while not done and steps < MAX_STEPS:\n    reply = model(messages, tools)\n    if reply.tool_calls:\n        for call in reply.tool_calls:\n            messages.append(run_tool(call))   # your code, with permission checks\n    else:\n        done = True",
   "remember": "Choose the lightest harness that meets the need. Frameworks save time until you must debug them.",
   "check": "What does a harness do that the model cannot do for itself?"
  },
  {
   "n": 4,
   "title": "Choosing frontier, open-source and local LLMs",
   "module": 2,
   "prereqs": "Tokens, pricing per million tokens, basic latency measurement.",
   "idea": "No model is best everywhere. You choose on four axes: intelligence on your task, speed, token cost and privacy. Local and open-weight models cost nothing per token but need hardware and care, and every lab here can run free.",
   "steps": [
    "Collect 30 real cases with the right answers.",
    "Run a frontier model, an open-weight model and a local model on them.",
    "Record accuracy, latency, cost per 1,000 tasks, and whether data may leave the customer's network.",
    "Route: easy steps to cheap models, hard steps to the strongest, with a fallback.",
    "Re-run the comparison when a new model arrives."
   ],
   "code": "",
   "remember": "Test on the customer's documents. Leaderboards do not predict your task.",
   "check": "When is a slower local model the right answer?"
  },
  {
   "n": 5,
   "title": "Evals and observability in Langfuse",
   "module": 3,
   "prereqs": "Testing habits and logging; a little statistics.",
   "idea": "An eval is a repeatable test for an AI system. A trace is a recorded run showing every model and tool call. Together they turn opinions about quality into numbers that drive design decisions and customer reporting.",
   "steps": [
    "Build a dataset of 50 or more cases, including nasty ones.",
    "Define graders: code checks first, then an LLM judge calibrated against human grades.",
    "Trace every run with tokens, latency and cost.",
    "Run experiments on two architecture options and compare scores side by side.",
    "Log the decision and the numbers. Add a business metric next to accuracy.",
    "Run evals in CI and watch production traces for new failure types."
   ],
   "code": "",
   "remember": "Small differences on small sets are noise. Grow the set from every real failure.",
   "check": "Which result would make you switch from a workflow to an agent?"
  },
  {
   "n": 6,
   "title": "Long-term memory with Agentic RAG over MCP",
   "module": 3,
   "prereqs": "Embeddings, SQL, MCP basics.",
   "idea": "Agentic RAG lets the agent decide when and what to retrieve. Memory is retrieval over things the agent stored earlier. Exposing search, remember and forget as MCP tools on a vector store gives any compatible agent the same memory.",
   "steps": [
    "Chunk documents by structure and embed them into pgvector with metadata.",
    "Add hybrid search (keywords plus vectors) and reranking.",
    "Wrap search, remember and forget as MCP tools.",
    "Give the agent clear tool descriptions so it retrieves when needed and not on every turn.",
    "Scope memory per user or tenant, add timestamps and expiry, allow deletion."
   ],
   "code": "",
   "remember": "Memory is a data store with privacy duties, not a notebook the model owns.",
   "check": "How do you stop one user's memories reaching another?"
  },
  {
   "n": 7,
   "title": "LangGraph durable state, crash recovery and human in the loop",
   "module": 4,
   "prereqs": "Python, state machines, Postgres.",
   "idea": "A LangGraph workflow is nodes updating shared state. With a checkpointer, state is saved at each step under a thread ID, so a run can resume after a crash, and interrupt can pause the run until a human answers.",
   "steps": [
    "Define a typed state and the nodes that update it.",
    "Compile the graph with a durable (Postgres) checkpointer.",
    "Run with a thread_id so the run can be found again.",
    "Call interrupt inside a node to ask a human, then resume with Command(resume=...).",
    "Kill the process mid-run and resume to prove recovery."
   ],
   "code": "from langgraph.types import interrupt, Command\n\ndef approve(state):\n    ok = interrupt({\"question\": \"Send this email?\", \"draft\": state[\"draft\"]})\n    return {\"approved\": ok}\n\ncfg = {\"configurable\": {\"thread_id\": \"claim-123\"}}\ngraph.invoke(inputs, config=cfg)               # runs until interrupt\ngraph.invoke(Command(resume=True), config=cfg) # human approved, continue",
   "remember": "On resume the node restarts from its beginning, so side effects must come after the interrupt or be idempotent.",
   "check": "What breaks if the checkpointer is in memory only?"
  },
  {
   "n": 8,
   "title": "Agent swarms, LLM as a judge and recursive self-improvement",
   "module": 4,
   "prereqs": "Evals from Module 3; LangGraph basics.",
   "idea": "A swarm is an orchestrator splitting work across parallel worker agents. A judge is a model scoring outputs against a rubric. Self-improvement means the system proposes changes to its own prompts or harness and keeps them only if a held-out eval improves.",
   "steps": [
    "Start with one agent and measure it. Add workers only for work that parallelises.",
    "Give each worker its own clean context and a narrow brief.",
    "Write a judge rubric and calibrate it against human grades.",
    "Let the system propose a change, test it on a held-out set, and accept only real gains.",
    "Require human approval before anything reaches production."
   ],
   "code": "",
   "remember": "More agents mean more cost and noise. Self-improvement without a held-out test just overfits.",
   "check": "How could an improvement loop learn to game its own judge?"
  },
  {
   "n": 9,
   "title": "Leading client initiatives, governance and responsible AI",
   "module": 6,
   "prereqs": "Consulting basics; Module 3 metrics.",
   "idea": "Technical delivery is half the job. You lead from discovery through measurable results to governance and handover, so the customer can run and trust the system.",
   "steps": [
    "Run discovery on the workflow, not the technology, and agree one success metric and baseline.",
    "Scope a thin first slice with a one-page scope and non-goals.",
    "Run a risk assessment: data protection, bias and error testing, human oversight, incident owner.",
    "Report weekly with the metric, what changed and what is next.",
    "Hand over with a runbook, eval suite, architecture diagram and training."
   ],
   "code": "",
   "remember": "If you cannot state the metric, you are not ready to build.",
   "check": "What belongs in a governance pack for a claims-triage agent?"
  },
  {
   "n": 10,
   "title": "Securing agents: prompt injection, the lethal trifecta, guardrails, AI gateways",
   "module": 5,
   "prereqs": "Least privilege and injection bugs; HTTP APIs.",
   "idea": "Models follow instructions found in the content they read. The lethal trifecta is an agent with access to private data, exposure to untrusted content and a way to communicate externally, which lets an attacker steal the data. The strongest defence is to break the combination, backed by policies enforced outside the model and a gateway for logging, limits and redaction.",
   "steps": [
    "List the agent's data, inputs and outbound channels.",
    "Mark which trifecta legs it has.",
    "Remove or isolate one leg: no outbound channel, or untrusted content in a separate agent with no data, or human approval before anything leaves.",
    "Give each tool its own narrow credential.",
    "Put policy checks and an AI gateway outside the model, then test with real attack cases."
   ],
   "code": "",
   "remember": "A rule written only as a prompt is a suggestion. Enforce it in code or policy.",
   "check": "Which leg is cheapest to remove for an email-reading assistant?"
  },
  {
   "n": 11,
   "title": "Data and integration architecture: enterprise context layer and MCP gateway",
   "module": 5,
   "prereqs": "APIs, OAuth/OIDC, data modelling.",
   "idea": "Agents need consistent business meaning and safe access to many systems. An enterprise context layer provides governed definitions, catalogue, access rules and lineage. An MCP gateway is the single door to MCP servers, handling authentication, allow-lists, rate limits and audit.",
   "steps": [
    "Inventory the systems and data the agent needs and who owns each.",
    "Define the key business terms once, in the context layer.",
    "Choose integration patterns per system: API, events, change capture, views, file drops.",
    "Put MCP servers behind a gateway with an approved registry and per-user permissions.",
    "Carry the user's identity through every hop and log each call."
   ],
   "code": "",
   "remember": "Permissions must follow the user all the way down, or the agent becomes a back door.",
   "check": "Why do agents give different answers to the same business question without a context layer?"
  },
  {
   "n": 12,
   "title": "Deploying on AWS Bedrock AgentCore (Runtime, Gateway, Policy, Memory)",
   "module": 6,
   "prereqs": "AWS IAM, containers, optionally Terraform or CDK.",
   "idea": "AgentCore is a managed platform for running agents. Runtime hosts them serverlessly, Gateway turns APIs and functions into tools, Memory keeps context, Identity handles who the agent acts as, and Policy applies deterministic Cedar rules outside the agent. Policy launched in preview, so check its status.",
   "steps": [
    "Package your LangGraph agent so Runtime can run it.",
    "Deploy it to Runtime and call it with a session per user.",
    "Register tools through Gateway rather than hard-coding endpoints.",
    "Add Memory scoped per user and session.",
    "Attach Policy rules that allow or block specific actions.",
    "Send traces and logs to CloudWatch or Langfuse, define it all as code, and write the runbook."
   ],
   "code": "",
   "remember": "Managed does not mean unreviewed. You still own the threat model and the metric.",
   "check": "Why put an action rule in Policy instead of the system prompt?"
  }
 ],
 "glossary": [
  {
   "term": "Token",
   "def": "A chunk of text the model reads or writes. You pay and wait per token."
  },
  {
   "term": "Context window",
   "def": "The most text a model can consider at once."
  },
  {
   "term": "Embedding",
   "def": "A vector of numbers that represents meaning, so similar texts sit close together."
  },
  {
   "term": "RAG",
   "def": "Retrieval-augmented generation: fetch relevant text, then have the model answer from it."
  },
  {
   "term": "Tool call",
   "def": "A model's request for your code to run a function and return the result."
  },
  {
   "term": "MCP",
   "def": "Model Context Protocol, a standard way to offer tools and data to agents."
  },
  {
   "term": "Harness",
   "def": "Everything around the model that makes it an agent: loop, tools, context, safety."
  },
  {
   "term": "ADLC",
   "def": "Agentic Development Lifecycle, software delivery where agents write much of the code under human review."
  },
  {
   "term": "Hook",
   "def": "A deterministic rule that runs on an agent action and can allow, ask or block it."
  },
  {
   "term": "Checkpoint",
   "def": "A saved snapshot of workflow state that a run can resume from."
  },
  {
   "term": "Thread ID",
   "def": "The key that identifies one run's saved state."
  },
  {
   "term": "Interrupt",
   "def": "A pause in a workflow that waits for a human answer."
  },
  {
   "term": "Idempotent",
   "def": "Safe to run twice with the same result as running once."
  },
  {
   "term": "Eval",
   "def": "A repeatable test that scores an AI system on a set of cases."
  },
  {
   "term": "LLM judge",
   "def": "A model that grades another model's output against a rubric."
  },
  {
   "term": "Trace",
   "def": "A recorded run showing each model call, tool call, time and cost."
  },
  {
   "term": "Prompt injection",
   "def": "Hidden instructions in content that the model follows as if they were yours."
  },
  {
   "term": "Lethal trifecta",
   "def": "Private data, untrusted content and external communication in one agent."
  },
  {
   "term": "Guardrail",
   "def": "A check on inputs, outputs or actions that limits what an agent can do."
  },
  {
   "term": "AI gateway",
   "def": "A layer in front of models handling authentication, limits, logging and redaction."
  },
  {
   "term": "Swarm",
   "def": "An orchestrator with many parallel worker agents."
  },
  {
   "term": "Fleet",
   "def": "Many deployed agents managed together."
  },
  {
   "term": "Cedar",
   "def": "The open-source policy language AgentCore Policy uses for allow and deny rules."
  }
 ]
};
window.PDFS = {"1": "pdf/module-1-role-foundations-and-claude-code-adlc.pdf", "2": "pdf/module-2-agent-harnesses-and-choosing-models.pdf", "3": "pdf/module-3-evals-observability-and-agentic-memory.pdf", "4": "pdf/module-4-production-workflows-and-scaling.pdf", "5": "pdf/module-5-security-and-enterprise-architecture.pdf", "6": "pdf/module-6-deploy-on-agentcore-and-lead-the-engagement.pdf", "guide": "pdf/revision-guide.pdf"};
