window.MODULES = [
 {
  "id": 1,
  "title": "LLM and API foundations",
  "weeks": "Weeks 1-3",
  "outcome": "Call an LLM API reliably, control what comes back, and explain cost and latency to a customer.",
  "lab": "A FastAPI service that takes document text and returns validated JSON, using tool use, streaming and prompt caching. Log tokens and cost per request and keep a 15-document test set.",
  "concepts": [
   {
    "term": "Tokens and context window",
    "desc": "You pay and wait per token. The window is the model's working memory, and very long inputs make it miss details in the middle."
   },
   {
    "term": "Message structure",
    "desc": "System prompt, alternating user and assistant turns, max_tokens, and the stop reason that tells you why generation ended."
   },
   {
    "term": "Prompting that works",
    "desc": "Explicit instructions, a few worked examples, XML-style tags to separate inputs, and at least one negative example."
   },
   {
    "term": "Structured output",
    "desc": "Define a JSON schema or a tool, validate with Pydantic, and retry with the validation error fed back."
   },
   {
    "term": "Tool use loop",
    "desc": "The model asks for a tool call, your code runs it, you return the result. The model never executes anything itself."
   },
   {
    "term": "Cost and latency levers",
    "desc": "Streaming, prompt caching (keep the stable prefix first), batch APIs, and smaller models for easy steps."
   },
   {
    "term": "Context engineering",
    "desc": "Deciding what goes in the window and in what order; trimming and summarising history."
   },
   {
    "term": "Extended thinking",
    "desc": "Worth the extra tokens for hard multi-step reasoning, wasteful for extraction."
   }
  ],
  "failures": [
   "Invented fields or values that look valid but are wrong.",
   "Output cut off at max_tokens and parsed as if complete.",
   "Retries that repeat a non-idempotent side effect.",
   "A changing timestamp at the top of the prompt that defeats caching.",
   "A prompt edit that quietly regresses an old case."
  ],
  "resources": [
   "Anthropic Academy: AI Fluency; Building with the Claude API (do its RAG section in Module 2).",
   "Anthropic prompt engineering overview: https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview",
   "DeepLearning.AI short courses on prompting and structured outputs."
  ],
  "labText": "A FastAPI service that takes document text and returns validated JSON, using tool use, streaming and prompt caching. Log tokens and cost per request and keep a 15-document test set.",
  "questions": [
   "Why does a changing timestamp at the start of a system prompt hurt prompt caching?",
   "How do you make sure a response matches your schema, and what happens when it does not?",
   "A customer's monthly bill doubled. Name three places you look.",
   "When is extended thinking worth its cost?",
   "What does a max_tokens stop reason mean for the code that reads the output?"
  ]
 },
 {
  "id": 2,
  "title": "RAG and data",
  "weeks": "Weeks 4-6",
  "outcome": "Build a retrieval system whose answers are cited and measurably correct, and show a customer the numbers that prove it.",
  "lab": "Pick a document domain you understand. Compare vectors only, hybrid, and hybrid plus rerank in a README table. Add citations and a \"not found\" path.",
  "concepts": [
   {
    "term": "Pipeline",
    "desc": "Parse, chunk, embed, index, retrieve, rerank, generate with citations."
   },
   {
    "term": "Parsing",
    "desc": "PDFs, tables and scans are where quality is won or lost. Inspect what the parser actually outputs."
   },
   {
    "term": "Chunking",
    "desc": "Split by structure (headings, clauses) rather than fixed size, and keep metadata such as document, section, page and date."
   },
   {
    "term": "Embeddings",
    "desc": "Similarity is not relevance. Changing the embedding model means re-embedding everything."
   },
   {
    "term": "Hybrid search",
    "desc": "Combine keyword search (BM25) with vectors using reciprocal rank fusion. Keywords win on IDs, codes and names."
   },
   {
    "term": "Reranking",
    "desc": "Retrieve about 50 candidates, then rerank to the best 5 with a cross-encoder or an LLM."
   },
   {
    "term": "pgvector",
    "desc": "HNSW versus IVFFlat indexes, metadata filters, and when a dedicated vector database is justified."
   },
   {
    "term": "Query rewriting and contextual chunks",
    "desc": "Rewrite vague questions, and prepend a short context line to each chunk before embedding."
   },
   {
    "term": "Grounded generation",
    "desc": "Require citations, and let the model answer \"not found\" when the sources do not say."
   },
   {
    "term": "Access control",
    "desc": "Filter retrieval by what the asking user may see, before the model reads anything."
   }
  ],
  "failures": [
   "A chunk boundary splits a clause, so the answer is only half there.",
   "A stale index serves last quarter's policy.",
   "The model answers confidently from text that is only loosely related.",
   "Another user's document leaks through a missing permission filter.",
   "Tables become word soup after parsing."
  ],
  "resources": [
   "Anthropic API course, RAG section; Anthropic's contextual retrieval write-up.",
   "DeepLearning.AI RAG course; pgvector README; Ragas docs for metric definitions.",
   "Measure before you tune: build a 40+ question eval set first, then track recall@5, MRR, faithfulness and answer correctness."
  ],
  "labText": "Pick a document domain you understand (insurance or reinsurance wordings are a good public-document choice). Compare three setups in a README table: vectors only, hybrid, hybrid plus rerank. Add citations and a \"not found\" path.",
  "questions": [
   "Why can a RAG system score well on faithfulness yet still give wrong answers?",
   "When does BM25 beat embeddings, and how do you combine them?",
   "How do you enforce per-user document permissions in retrieval?",
   "You change the embedding model. What must happen next, and what do you check?",
   "When would you skip RAG and put the whole document in the context window?"
  ]
 },
 {
  "id": 3,
  "title": "Agents, tool use and MCP",
  "weeks": "Weeks 7-9",
  "outcome": "Decide when a task needs an agent at all, design tools a model uses well, and build an MCP server with an agent on top.",
  "lab": "A Python MCP server wrapping two systems plus an agent that uses it. Write actions need human approval, runs stop at a step budget, and every run produces a readable trace.",
  "concepts": [
   {
    "term": "Workflow or agent",
    "desc": "A workflow follows code paths you wrote; an agent decides its own next step. Start with the simplest thing that works and add autonomy only when the task needs it."
   },
   {
    "term": "Five workflow patterns",
    "desc": "Prompt chaining, routing, parallelisation, orchestrator-workers, evaluator-optimiser. Know one customer example for each."
   },
   {
    "term": "Agent loop",
    "desc": "Observe, decide, act, observe. Set a step limit, a token budget and a clear stop condition."
   },
   {
    "term": "Tool design",
    "desc": "Few tools with clear names. The description is a prompt, so write it like one. Return short results and error messages that tell the model what to try next."
   },
   {
    "term": "MCP",
    "desc": "A standard way to expose tools, resources and prompts to any compatible client. Know stdio versus HTTP transport, and when a plain function tool is enough."
   },
   {
    "term": "Frameworks",
    "desc": "Build the raw loop once, then use one framework (Claude Agent SDK or LangGraph) and know what the other gives you."
   },
   {
    "term": "Memory and state",
    "desc": "The context window, external stores, scratch files, and compaction when history grows."
   },
   {
    "term": "Human approval",
    "desc": "Put a gate in front of anything irreversible, such as payments, deletes and sent emails."
   },
   {
    "term": "Multi-agent",
    "desc": "Only for work that parallelises or needs separate contexts. It costs more and is harder to debug."
   }
  ],
  "failures": [
   "Loops that never end, or spend the budget on one stuck step.",
   "Wrong tool chosen once there are many similar tools.",
   "Tool errors swallowed, so the agent carries on as if it worked.",
   "Instructions hidden in a tool result or web page that the agent obeys (prompt injection).",
   "Small mistakes that compound over twenty steps."
  ],
  "resources": [
   "Anthropic Academy: Introduction to MCP; MCP Advanced Topics; Introduction to Agent Skills; Claude Code in Action.",
   "Anthropic's \"Building effective agents\" article; the DeepLearning.AI Agentic AI course; LangGraph docs."
  ],
  "labText": "A Python MCP server wrapping two systems (for example a mock ticketing API and a Postgres database) plus an agent that uses it. Write actions need human approval, runs stop at a step budget, and every run produces a readable trace.",
  "questions": [
   "A customer wants \"an agent\" for invoice matching. How do you decide between a workflow and an agent?",
   "Why is an overlong tool list a problem, and what do you do about it?",
   "Where can prompt injection enter an agent, and which controls limit the damage?",
   "What does MCP give you over hand-written function tools, and what does it cost?",
   "How do you keep a thirty-step agent run from drifting off course?"
  ]
 },
 {
  "id": 4,
  "title": "Evals, reliability and security",
  "weeks": "Weeks 10-11",
  "outcome": "Prove that a system works, catch regressions before a customer does, and explain its security posture to an IT reviewer.",
  "lab": "Add to your Module 2 and 3 labs a 50-case eval harness run in CI, tracing, a cost report, and ten prompt-injection test cases with the defences that stop them. Write a one-page threat model.",
  "concepts": [
   {
    "term": "Eval set",
    "desc": "50 or more real cases with expected outcomes, split into easy, typical and nasty. Grow it from every production failure."
   },
   {
    "term": "Graders",
    "desc": "Exact match and code checks first, then an LLM judge for open-ended answers. Calibrate the judge against 20 cases you graded by hand, and watch for bias toward long answers."
   },
   {
    "term": "Regression gate",
    "desc": "Run the eval in CI on every prompt, model or retrieval change, and block merges that drop the score."
   },
   {
    "term": "Observability",
    "desc": "Trace every run (inputs, tool calls, latency, tokens, cost) with a tool such as Langfuse or LangSmith, or your own structured logs."
   },
   {
    "term": "Reliability patterns",
    "desc": "Timeouts, retries with backoff, idempotency keys, fallbacks to a simpler model or path, and a graceful \"I cannot do that\" answer."
   },
   {
    "term": "Security basics",
    "desc": "Prompt injection, data exfiltration through tool output, least-privilege credentials per tool, secrets handling, PII redaction, audit logs."
   },
   {
    "term": "Guardrails",
    "desc": "Input and output checks, allow-lists for actions, and human review for high-risk steps."
   },
   {
    "term": "Cost control",
    "desc": "Per-run and per-customer budgets, caching, and model routing."
   }
  ],
  "failures": [
   "The eval set is too clean, so scores look great and users still complain.",
   "An LLM judge rewards fluent wrong answers.",
   "A small prompt tweak breaks an edge case nobody tested.",
   "The agent holds one broad credential, so a single injection reaches everything.",
   "Logs capture customer PII with no retention rule."
  ],
  "resources": [
   "Anthropic docs on evaluations and on mitigating jailbreaks and prompt injection.",
   "OWASP Top 10 for LLM Applications; Ragas and Langfuse docs."
  ],
  "labText": "Add to your Module 2 and 3 labs a 50-case eval harness run in CI, tracing, a cost report, and ten prompt-injection test cases with the defences that stop them. Write a one-page threat model.",
  "questions": [
   "How do you check that an LLM judge can be trusted?",
   "Your prompt change lifts the average score but breaks two important cases. What does your process do?",
   "Walk through one prompt-injection attack on your agent and the layered defences.",
   "Which credentials should each tool hold, and why?",
   "What do you log, and what must you never log?"
  ]
 },
 {
  "id": 5,
  "title": "Production and enterprise integration",
  "weeks": "Weeks 12-14",
  "outcome": "Deploy an LLM system into a customer-style AWS environment and pass the questions an IT and security team will ask.",
  "lab": "Deploy the Module 3 agent on AWS with a queue, SSO or API-key auth, infrastructure as code, a monitoring dashboard and a spend alert. Write a runbook and a one-page data-flow diagram, then have a peer review them as if they were the customer's security team.",
  "concepts": [
   {
    "term": "Where the model runs",
    "desc": "The vendor API directly, or through a cloud service such as Amazon Bedrock when data must stay inside the customer's cloud account. Know the trade-offs in latency, features and approval effort."
   },
   {
    "term": "Async by default",
    "desc": "LLM calls take seconds. Use a queue and workers (Celery with Redis, or SQS), job status endpoints, and streaming to the UI."
   },
   {
    "term": "Rate limits and resilience",
    "desc": "Token-per-minute limits, backoff with jitter, circuit breakers, and a fallback model or degraded mode."
   },
   {
    "term": "Identity and access",
    "desc": "SSO (OIDC or SAML), per-user permissions carried through to retrieval and tools, and service roles with least privilege."
   },
   {
    "term": "Network and data",
    "desc": "VPC endpoints or private connectivity, encryption in transit and at rest, data residency, retention and deletion."
   },
   {
    "term": "Infrastructure as code and CI/CD",
    "desc": "Terraform or CDK, environments, secrets management, rollbacks."
   },
   {
    "term": "Monitoring and cost",
    "desc": "Dashboards for latency, error rate, tokens and spend, with alerts on spend spikes."
   },
   {
    "term": "Legacy integration",
    "desc": "REST, SOAP, database views, SFTP drops and CSV exports. Most customer systems are not clean APIs, and you adapt to them."
   },
   {
    "term": "Handover",
    "desc": "Runbook, architecture diagram, on-call notes and a training session for the customer's team."
   }
  ],
  "failures": [
   "Synchronous calls time out behind a load balancer.",
   "A retry storm after a provider outage burns the rate limit.",
   "The security review blocks launch because data flow was never documented.",
   "A cost spike nobody sees until the invoice arrives.",
   "The system works, but nobody at the customer can operate it."
  ],
  "resources": [
   "AWS docs for Bedrock, SQS and VPC endpoints; your Solutions Architect course for networking and IAM.",
   "Terraform or CDK getting-started guides; the Anthropic docs on rate limits and batch processing."
  ],
  "labText": "Deploy the Module 3 agent on AWS with a queue, SSO or API-key auth, infrastructure as code, a monitoring dashboard and a spend alert. Write a runbook and a one-page data-flow diagram, then have a peer review them as if they were the customer's security team.",
  "questions": [
   "Why use a queue for LLM work, and what does the user see while they wait?",
   "A customer says data must not leave their AWS account. What are your options?",
   "How do per-user permissions travel from login to retrieval to tool calls?",
   "Describe your response to a two-hour provider outage.",
   "What goes in a handover pack so the customer can run this without you?"
  ]
 },
 {
  "id": 6,
  "title": "FDE craft and capstone",
  "weeks": "Weeks 15-16",
  "outcome": "Walk into an ambiguous customer problem, agree what success means, ship a thin first version, and hand it over.",
  "lab": "Capstone. Invent a customer from a domain you have worked in and write a one-page brief. Deliver discovery notes and scope, a working system reusing your earlier labs, a 5-minute demo recording, a handover pack, a 1,000-word case study, and two recorded mock customer sessions.",
  "concepts": [
   {
    "term": "Discovery",
    "desc": "Ask about the workflow, not the technology. Count volume, time per task, error rate and who owns the data. The Mom Test (Rob Fitzpatrick) is the standard primer."
   },
   {
    "term": "Success metric first",
    "desc": "Agree one number, for example minutes per claim triaged, before you build anything."
   },
   {
    "term": "Scoping",
    "desc": "A thin vertical slice deliverable in two weeks, with a one-page scope that lists non-goals."
   },
   {
    "term": "Stakeholder map",
    "desc": "Champion, economic buyer, IT and security, end users, and the sceptic. Each needs something different from you."
   },
   {
    "term": "Demo craft",
    "desc": "Use the customer's own data, show a failure and how the system handles it, and tell a five-minute story of before, after and next."
   },
   {
    "term": "Expectation setting",
    "desc": "The system is probabilistic. Agree an accuracy target, an escalation path for low-confidence cases, and a review cadence."
   },
   {
    "term": "Feedback loop",
    "desc": "Ship weekly, read the traces, tune, and keep a visible changelog."
   },
   {
    "term": "Product feedback",
    "desc": "Write up patterns you see across customers. Passing these to the product team is part of the job."
   }
  ],
  "failures": [
   "Building before the metric is agreed, so \"done\" is an opinion.",
   "A demo on cherry-picked data that collapses on real documents.",
   "Scope creep, until you are the customer's one-person support desk.",
   "No handover, so the system stops when you leave."
  ],
  "resources": [
   "KDnuggets: 7 steps to become an FDE. https://www.kdnuggets.com/7-steps-to-become-a-forward-deployed-engineer-in-2026",
   "FullStack: the seven skills of an FDE. https://www.fullstack.com/blog/the-seven-skills-that-define-a-forward-deployed-engineer",
   "Write three STAR-format stories from your own past projects for interviews."
  ],
  "labText": "Capstone. Invent a customer from a domain you have worked in (broker submissions or claims triage are good fits) and write a one-page brief. Deliver discovery notes and scope with the success metric, a working system reusing your RAG, agent, eval and deployment labs, a 5-minute demo recording, a handover pack (runbook, architecture diagram, training outline), a 1,000-word case study, and two recorded mock customer sessions with a friend playing the customer.",
  "questions": [
   "A customer says \"we want an AI assistant\". List your first five discovery questions.",
   "How do you set an accuracy target for a system that will never be perfect?",
   "The demo fails live. What do you do in the next 60 seconds?",
   "What belongs in a one-page scope, and what do you refuse to put in it?",
   "Give a two-minute answer to \"tell me about a time you shipped something ambiguous\"."
  ]
 }
];
window.PDFS = {"1": "pdf/module-1-llm-and-api-foundations.pdf", "2": "pdf/module-2-rag-and-data.pdf", "3": "pdf/module-3-agents-tool-use-and-mcp.pdf", "4": "pdf/module-4-evals-reliability-and-security.pdf", "5": "pdf/module-5-production-and-enterprise-integration.pdf", "6": "pdf/module-6-fde-craft-and-capstone.pdf"};
