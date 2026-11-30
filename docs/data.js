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
window.PDFS = {"1": "pdf/module-1-role-foundations-and-claude-code-adlc.pdf", "2": "pdf/module-2-agent-harnesses-and-choosing-models.pdf", "3": "pdf/module-3-evals-observability-and-agentic-memory.pdf", "4": "pdf/module-4-production-workflows-and-scaling.pdf", "5": "pdf/module-5-security-and-enterprise-architecture.pdf", "6": "pdf/module-6-deploy-on-agentcore-and-lead-the-engagement.pdf"};
