// In-depth lessons on the basics. Block types: p (paragraph), h (heading), list (bullets), code, tip, fail.
window.BASICS = [
  {
    id: 1, title: "What an LLM actually is", minutes: 35, next: "Module 1",
    summary: "Tokens, context windows, sampling and why the same prompt can give different answers.",
    blocks: [
      { p: "A large language model (LLM) is a program that reads a sequence of text and predicts what text should come next, one small piece at a time. Everything else you will build in this course, agents, RAG, tools, sits on top of that one ability. If you understand it well, most of the odd behaviour you will meet in production stops being odd." },
      { h: "Tokens: the unit the model works in" },
      { p: "The model does not read letters or words. Text is first chopped into tokens, chunks that are often a short word or part of a word. As a rough guide, one token is about four characters of English, so 1,000 tokens is roughly 750 words. Code, numbers and non-English text usually need more tokens per character. Why you care: you are billed per token, and limits are set in tokens, not characters." },
      { h: "The context window: the model's entire working memory" },
      { p: "A model can only consider a fixed number of tokens at once, called the context window. Your prompt, the conversation so far, any documents you paste in and the answer being written all share that one budget. If you exceed it, the call fails or older text is dropped. A bigger window helps, but it does not make the model remember anything between calls." },
      { h: "The model is stateless" },
      { p: "This is the idea backend engineers grasp fastest. An LLM API is like a stateless HTTP service: it keeps nothing between requests. A chat feels continuous only because your code sends the whole conversation again on every call. That also means cost and latency grow with conversation length, because every turn re-sends everything." },
      { code: "history = []\n\ndef ask(user_text):\n    history.append({\"role\": \"user\", \"content\": user_text})\n    reply = client.chat(model=MODEL, messages=history, max_tokens=500)\n    history.append({\"role\": \"assistant\", \"content\": reply.text})\n    return reply.text\n\n# The model never \"remembers\". YOU store history and re-send it each call.\n# (SDK names differ by provider; the shape is the same.)" },
      { h: "Sampling: why answers vary" },
      { p: "At each step the model produces a probability for every possible next token and then picks one. Temperature controls how adventurous that pick is. Near 0 it almost always takes the most likely token, so output is stable and good for extraction and classification. Higher values allow more variety, which suits brainstorming. Even at low temperature, results can differ slightly between calls, so never build logic that assumes identical output." },
      { h: "Training versus inference" },
      { list: [
        "Training is when the model learns patterns from huge amounts of text. It is done once by the lab and costs a fortune. You do not do this.",
        "Inference is using the trained model: you send tokens in, you get tokens out. This is the only part you pay for per call.",
        "Knowledge cutoff: the model knows nothing after its training data ends, and may be wrong about recent or obscure facts. To give it fresh facts you must put them in the prompt (this is what RAG does)."
      ] },
      { h: "Hallucination" },
      { p: "Because the model is trained to produce plausible text, it will sometimes produce confident text that is false. It is not lying; it is completing a pattern. The practical defences are: supply the real facts in the prompt, ask it to say \"I don't know\" when the source lacks the answer, require citations, and check outputs that matter." },
      { tip: "Backend translation: an LLM call is a stateless, slightly non-deterministic, per-token-billed service with a hard payload limit. Design around those four facts and you are already thinking like an FDE." },
      { fail: "Production failures to expect: prompts that silently exceed the context window; chat costs that climb every turn; code that assumes the same input gives the same output; and trusting an answer because it sounds sure." }
    ],
    check: [
      { q: "Why does a long chat get more expensive with every message?", a: "The API is stateless, so your code re-sends the full history each call, and you pay for all input tokens every time." },
      { q: "What is the context window, and what shares it?", a: "The maximum tokens the model can consider at once. The prompt, history, pasted documents and the generated answer all share it." },
      { q: "When would you set temperature near 0, and why?", a: "For extraction, classification and structured output, where you want stable, repeatable results." },
      { q: "How do you reduce hallucination about facts the model may not know?", a: "Put the real source text in the prompt, tell it to say it does not know when the source lacks the answer, and require citations." }
    ]
  },
  {
    id: 2, title: "Prompting and structured output", minutes: 40, next: "Module 1",
    summary: "Writing instructions the model follows, and forcing answers into a shape your code can trust.",
    blocks: [
      { p: "A prompt is the interface between your code and the model. Treat it like source code: it has inputs, expected outputs, bugs, and it should live in version control. Good prompting is mostly clear communication, not magic phrases." },
      { h: "The parts of a prompt" },
      { list: [
        "System prompt: the standing role and rules (\"You are a support triage assistant. Never invent order numbers.\"). Set once, applies to the whole conversation.",
        "User message: the actual request and the data to work on.",
        "Examples (few-shot): two or three sample inputs with the exact output you want. This is the single most reliable way to fix format and tone.",
        "Constraints: length, language, what to do when unsure."
      ] },
      { h: "What makes a prompt work" },
      { list: [
        "Be specific about the task, the audience and the output format. \"Summarise\" is vague; \"Summarise in three bullets for a non-technical manager\" is not.",
        "Separate instructions from data with clear delimiters, such as XML-style tags or triple quotes, so the model knows which is which.",
        "Say what to do, not only what to avoid. Give a fallback: \"If the ticket has no order number, return null.\"",
        "Give the model room to reason on hard tasks, for example by asking it to think through the steps before answering, then output the final answer in a fixed place."
      ] },
      { code: "SYSTEM = \"\"\"You triage customer tickets.\nReturn only JSON matching the schema. If a field is unknown use null.\"\"\"\n\nUSER = f\"\"\"<ticket>\n{ticket_text}\n</ticket>\n\nClassify the ticket.\"\"\"" },
      { h: "Structured output: make the answer machine-readable" },
      { p: "Free text is fine for people, but your code needs fields it can rely on. Ask for JSON that matches a schema, then validate it in code the way you would validate any untrusted request body. Many providers also offer a structured-output or tool-calling mode that constrains the model to your schema, which is more reliable than asking nicely." },
      { code: "from pydantic import BaseModel, ValidationError\n\nclass Ticket(BaseModel):\n    category: str          # billing | bug | other\n    urgency: int           # 1 to 5\n    order_id: str | None\n\ndef classify(text, retries=2):\n    for _ in range(retries + 1):\n        raw = call_llm(SYSTEM, text)\n        try:\n            return Ticket.model_validate_json(raw)\n        except ValidationError as e:\n            text += f\"\\nYour last answer was invalid: {e}. Return valid JSON only.\"\n    raise RuntimeError(\"model never returned valid output\")" },
      { tip: "Validate, then retry with the error message. This validate-and-retry loop is the cheapest reliability upgrade you can make, and you will reuse it constantly." },
      { h: "Prompts are code" },
      { p: "Keep prompts in files, review changes in pull requests, and test them against a fixed set of examples (you will build this properly in the evals lesson). A prompt change that fixes one case can quietly break five others." },
      { fail: "Production failures to expect: the model wraps JSON in extra prose and your parser crashes; user-supplied text contains instructions that override yours; a small wording change causes a regression nobody notices; and prompts that grow into unreadable walls of text." }
    ],
    check: [
      { q: "Why use delimiters like <ticket> tags around user data?", a: "So the model can tell your instructions from the data, which improves accuracy and reduces the chance that instructions inside the data are obeyed." },
      { q: "What is few-shot prompting and when does it help most?", a: "Including a few example inputs with the exact desired outputs. It helps most with format, tone and edge-case behaviour." },
      { q: "Describe the validate-and-retry pattern.", a: "Parse the output against a schema; if it fails, send the validation error back to the model and ask it to fix its answer, up to a limited number of attempts." },
      { q: "Why version prompts like code?", a: "Prompt edits change behaviour in ways that are easy to miss; version control and a test set let you review and catch regressions." }
    ]
  },
  {
    id: 3, title: "Tool calling and the agent loop", minutes: 45, next: "Module 2",
    summary: "How a model that can only output text ends up doing real work: the loop at the heart of every agent.",
    blocks: [
      { p: "An LLM can only produce text. It cannot query your database or send an email. Tool calling is the trick that bridges this: you describe functions to the model, the model replies with a request to call one, your code runs it, and you hand the result back. Repeat until the model gives a final answer. That loop is an agent." },
      { h: "A tool is a description plus a function" },
      { p: "You give the model a name, a plain-language description, and a JSON schema for the arguments. The model reads the description to decide when to use the tool, so the description is effectively part of the prompt. Write it like documentation for a new colleague: what it does, when to use it, what the arguments mean, and what it returns." },
      { code: "tools = [{\n    \"name\": \"get_order_status\",\n    \"description\": \"Look up the shipping status of one order by its ID. Use when the customer asks where their order is.\",\n    \"input_schema\": {\n        \"type\": \"object\",\n        \"properties\": {\"order_id\": {\"type\": \"string\", \"description\": \"e.g. A-10293\"}},\n        \"required\": [\"order_id\"],\n    },\n}]" },
      { h: "The agent loop" },
      { code: "messages = [{\"role\": \"user\", \"content\": question}]\nfor step in range(MAX_STEPS):               # always cap the loop\n    reply = llm(messages, tools=tools)\n    messages.append(reply.as_message())\n    if not reply.tool_calls:                 # no tool wanted: we are done\n        return reply.text\n    for call in reply.tool_calls:\n        try:\n            result = TOOLS[call.name](**call.args)   # YOUR code runs it\n        except Exception as e:\n            result = f\"Error: {e}\"                    # let the model see failures\n        messages.append(tool_result(call.id, result))\nraise RuntimeError(\"agent did not finish in time\")" },
      { p: "Read that loop slowly. The model never runs anything. It asks, you decide whether to run it, and you control what it sees back. All the safety, logging and cost control in a real system lives in that code you own." },
      { h: "Design rules that save you later" },
      { list: [
        "Few, well-named tools beat many overlapping ones. If two tools sound alike, the model will mix them up.",
        "Return short, useful results. A tool that dumps 50,000 tokens of JSON will flood the context window.",
        "Return errors as text the model can act on (\"order not found, check the ID format\") instead of crashing.",
        "Make actions that change things idempotent, so a retry does not charge a card twice.",
        "Always set a maximum number of steps and a cost or time limit."
      ] },
      { h: "Where \"agent harness\" fits" },
      { p: "Model plus loop plus tools plus the surrounding machinery (planning, memory, permissions, retries) is what the course calls the harness. Frameworks such as LangChain, LangGraph, Deep Agents and the Claude Agent SDK package that machinery so you do not rewrite it, but they are all this same loop underneath." },
      { tip: "Once you can write this loop by hand, every framework becomes easy to read. Do that first in Module 2, then let a framework save you time." },
      { fail: "Production failures to expect: an infinite loop because the model keeps calling the same tool; a tool result so large it breaks the context; a retried tool that duplicates a side effect; and the model calling a tool with invented arguments." }
    ],
    check: [
      { q: "Who actually executes a tool, the model or your code?", a: "Your code. The model only emits a request naming the tool and arguments; you run it and return the result." },
      { q: "Why does the tool description matter so much?", a: "The model uses it to decide when and how to call the tool, so it works as part of the prompt." },
      { q: "Name three safeguards every agent loop needs.", a: "A maximum step count, error handling that returns readable errors, and limits on result size and cost. Idempotent side effects are a fourth." },
      { q: "How does this relate to the word 'harness'?", a: "The harness is the loop plus tools and the supporting machinery around the model: planning, memory, permissions, retries and so on." }
    ]
  },
  {
    id: 4, title: "Embeddings, vector search and RAG", minutes: 50, next: "Module 3",
    summary: "How to give a model your own knowledge: turning text into vectors, searching them, and answering from what you find.",
    blocks: [
      { p: "A model does not know your company's documents, and stuffing everything into the prompt is too expensive and too big. Retrieval-augmented generation (RAG) solves this: search your own data for the few relevant passages, put only those in the prompt, and ask the model to answer from them." },
      { h: "Embeddings: meaning as numbers" },
      { p: "An embedding model turns a piece of text into a list of numbers (a vector), for example a few hundred to a few thousand values. Texts with similar meaning end up close together in that space, even if they share no words: \"refund policy\" lands near \"how do I get my money back\". Closeness is usually measured with cosine similarity, where 1 means the same direction and 0 means unrelated." },
      { h: "The RAG pipeline" },
      { list: [
        "Ingest: split documents into chunks, embed each chunk, and store the vector with the text and metadata (source, date, access level).",
        "Retrieve: embed the user's question, find the nearest chunks (top-k, often 3 to 10).",
        "Generate: put those chunks in the prompt and ask the model to answer only from them, citing the source.",
        "Check: if nothing relevant is found, say so instead of guessing."
      ] },
      { h: "Chunking is where most RAG quality is won or lost" },
      { p: "Chunks that are too big dilute the meaning and waste tokens. Chunks that are too small lose the context needed to make sense. A common start is a few hundred tokens with a small overlap between neighbours, split on natural boundaries such as headings and paragraphs. Attach metadata so you can filter (only this customer's documents, only the latest version)." },
      { h: "You already know the datastore" },
      { p: "The pgvector extension adds a vector column type and similarity search to PostgreSQL, so you can keep chunks, metadata and permissions in the database you already run. This is often the right first choice before a dedicated vector database." },
      { code: "CREATE EXTENSION IF NOT EXISTS vector;\nCREATE TABLE chunks (\n  id bigserial PRIMARY KEY,\n  doc_id text,\n  content text,\n  embedding vector(1536)      -- must match your embedding model's size\n);\n\n-- nearest 5 chunks to the question's embedding ($1), cosine distance\nSELECT id, doc_id, content\nFROM chunks\nORDER BY embedding <=> $1\nLIMIT 5;" },
      { h: "Making retrieval better" },
      { list: [
        "Hybrid search: combine keyword search (good for exact names and codes) with vector search (good for meaning).",
        "Metadata filters: restrict by customer, product or date before ranking.",
        "Reranking: fetch more candidates, then let a second model order them.",
        "Agentic RAG: instead of one fixed search, give the agent a search tool so it can rephrase, search again and combine results."
      ] },
      { h: "Measure retrieval separately" },
      { p: "When an answer is wrong, first ask: did we retrieve the right passage? If not, fix search. If yes but the answer is still wrong, fix the prompt. Keep a small list of questions with the passages that should be found, and track how often they appear in the top-k. Mixing the two problems is how teams waste weeks." },
      { fail: "Production failures to expect: badly split chunks that cut a table in half; stale documents still being retrieved after an update; one customer's data leaking into another's answers because no filter was applied; and answers that sound grounded but ignore the retrieved text." }
    ],
    check: [
      { q: "What does an embedding represent, and how is closeness measured?", a: "The meaning of a piece of text as a vector of numbers. Closeness is commonly measured with cosine similarity or distance." },
      { q: "List the steps of the RAG pipeline.", a: "Ingest and chunk, embed and store, embed the question, retrieve top-k, put the chunks in the prompt, generate a cited answer, and handle the no-result case." },
      { q: "A RAG bot gives a wrong answer. How do you tell whether search or the prompt is at fault?", a: "Check whether the correct passage was in the retrieved top-k. If not, fix retrieval and chunking; if it was, fix the prompt or the model instructions." },
      { q: "Why add metadata filters?", a: "They enforce access control and relevance, for example only the right customer's documents or the latest version." }
    ]
  },
  {
    id: 5, title: "State, memory and context management", minutes: 40, next: "Module 4",
    summary: "Short-term versus long-term memory, checkpoints, and how to pause and resume safely.",
    blocks: [
      { p: "Because the model is stateless, everything an agent \"remembers\" is something your system stores and puts back into the prompt. Designing what to keep, where, and for how long is a large part of real agent engineering." },
      { h: "Short-term memory: the thread" },
      { p: "Within one conversation or task, memory is simply the message history. It grows with every step. When it nears the context limit you must reduce it. The usual options are to drop the oldest messages, to summarise older ones into a short note, or to store large tool outputs outside the prompt and keep only a reference." },
      { h: "Long-term memory: across sessions" },
      { p: "To remember a user next week, you need a store outside the prompt: a table, a key-value store, or a vector index. The agent saves facts it learns (\"prefers invoices by email\") and retrieves relevant ones at the start of later conversations. A clean design gives the agent explicit tools such as search_memory, remember and forget, so memory use is visible and controllable. Be careful about what you store: only what is useful, with a way to delete it." },
      { h: "Checkpoints: saving progress" },
      { p: "A long-running agent can crash, time out or be redeployed halfway through. A checkpoint saves the agent's state after each step to a database, keyed by a thread or run ID. After a failure, you reload the last checkpoint and continue instead of starting over. This is the same idea as a workflow engine persisting task state, or a Celery job you can resume." },
      { h: "Human in the loop" },
      { p: "Some steps should not run without a person's approval: sending money, deleting data, emailing a customer. Pause the run before that step, save state, notify a human, and resume when they approve or reject. This only works because state is persisted: the process can stop completely and continue hours later." },
      { code: "# the shape of the idea (framework details vary)\nstate = load_checkpoint(thread_id) or new_state(task)\nwhile not state.done:\n    state = run_one_step(state)\n    save_checkpoint(thread_id, state)\n    if state.needs_approval:\n        notify_human(thread_id, state.pending_action)\n        return \"paused\"          # process may exit here\n\n# later, after a human clicks approve:\nstate = load_checkpoint(thread_id)\nstate.approved = True\nresume(state)" },
      { h: "Idempotency matters again" },
      { p: "If a step crashes after sending an email but before saving the checkpoint, the retry will send it twice. Give side effects a unique key (for example the run ID plus step number) and check it before acting, exactly as you would for payment calls." },
      { fail: "Production failures to expect: context overflow in long tasks; a crash that loses hours of work because nothing was saved; duplicated side effects on retry; and memories that were wrong, stale or about the wrong user." }
    ],
    check: [
      { q: "Where does an agent's memory actually live?", a: "In your own storage and re-injected into the prompt. The model itself keeps nothing between calls." },
      { q: "Name three ways to handle a growing message history.", a: "Truncate old messages, summarise them, or move large tool outputs out of the prompt and keep references." },
      { q: "What is a checkpoint and why use one?", a: "Saved agent state after each step, keyed by a thread ID, so a crashed or paused run can resume instead of restarting." },
      { q: "Why must side effects be idempotent in a resumable agent?", a: "A retry after a crash can repeat the last step; a unique key prevents duplicates such as double emails or charges." }
    ]
  },
  {
    id: 6, title: "Evals and observability", minutes: 40, next: "Module 3",
    summary: "How to know whether your agent is any good, and how to see what it did when it is not.",
    blocks: [
      { p: "Traditional tests check that a function returns an exact value. LLM output is open-ended and varies, so \"it worked once when I tried it\" proves little. Evals are the replacement: a repeatable way to score behaviour on a set of realistic cases. Observability is the other half: being able to see exactly what happened in any run." },
      { h: "Build a small eval set first" },
      { p: "Start with 20 to 50 real or realistic inputs, each with either an expected answer or a clear rule for what a good answer looks like. Include easy cases, hard cases and cases where the right behaviour is to refuse or say \"I don't know\". Grow the set every time a real failure shows up. A small honest set beats a large invented one." },
      { h: "Three ways to score" },
      { list: [
        "Code checks: exact match, regex, valid JSON, \"did it call the right tool with the right arguments\". Cheap and reliable; use these wherever possible.",
        "LLM as a judge: a second model grades an answer against a written rubric (\"Is every claim supported by the source? Score 1 to 5 with a reason\"). Good for open-ended text, but judges have biases such as favouring longer answers.",
        "Human review: the ground truth. Use it to calibrate the judge, then spot-check regularly."
      ] },
      { tip: "Never trust an LLM judge you have not compared with human labels on a sample. Agreement with a person is the proof that the judge is usable." },
      { h: "Traces: seeing inside a run" },
      { p: "A trace records every step of one run: each model call with its prompt and response, each tool call with arguments and result, timings, token counts and cost. When a customer says the agent gave a strange answer, you open the trace and see exactly where it went wrong. Tools such as Langfuse collect traces and let you attach scores and build datasets from real traffic." },
      { h: "The improvement loop" },
      { list: [
        "Change one thing (prompt, model, tool description, chunk size).",
        "Run the eval set and compare scores, cost and latency with the previous version.",
        "Keep the change only if it helps and nothing important regressed.",
        "Add any new real failures to the eval set."
      ] },
      { h: "Measure what the business cares about" },
      { p: "Accuracy scores matter, but the customer cares about outcomes: tickets resolved without a human, minutes saved, errors avoided, cost per task. Agree the metric with the client at the start, record a baseline from the current manual process, and report against it." },
      { fail: "Production failures to expect: shipping on a few lucky demos; a judge that quietly rewards confident wrong answers; an eval set that no longer resembles real traffic; and no trace data when something goes wrong at 2am." }
    ],
    check: [
      { q: "Why are ordinary unit tests not enough for an LLM feature?", a: "Output is open-ended and can vary, so you need scored evaluation over many realistic cases rather than one exact expected value." },
      { q: "When is an LLM judge appropriate, and what must you do before trusting it?", a: "For open-ended answers that code cannot score. Compare its scores with human labels on a sample to confirm it agrees." },
      { q: "What does a trace contain and when do you use it?", a: "Every model call, tool call, timing, token count and cost for one run; you use it to debug a specific bad answer." },
      { q: "How should a client's success be measured?", a: "With an agreed business metric and a baseline from the existing process, such as resolution rate, time saved or cost per task." }
    ]
  },
  {
    id: 7, title: "Security basics for agents", minutes: 40, next: "Module 5",
    summary: "Prompt injection, the lethal trifecta, and the habits that keep an agent from being turned against you.",
    blocks: [
      { p: "An agent reads text and then acts on it. That combination is dangerous, because anyone who can get text in front of the agent may be able to steer its actions. Security here is mostly about limiting what a manipulated agent could do." },
      { h: "Prompt injection" },
      { p: "Prompt injection is when instructions hidden in data the agent reads (a web page, an email, a PDF, a support ticket) are treated as commands. The model cannot reliably tell your instructions from instructions embedded in content, because both are just text in the prompt. The closest backend analogy is SQL injection: untrusted input being interpreted as code." },
      { h: "The lethal trifecta" },
      { p: "An agent is at serious risk when it combines all three of these at once:" },
      { list: [
        "Access to private data (customer records, internal documents, secrets).",
        "Exposure to untrusted content (emails, web pages, uploads, other users' messages).",
        "The ability to communicate externally (send email, make web requests, post messages, write to shared places).",
      ] },
      { p: "With all three, an attacker can plant instructions in content the agent reads, make it gather private data, and make it send that data out. The most dependable defence is to break the trifecta by design: remove at least one of the three for any given agent or step." },
      { h: "Habits that reduce risk" },
      { list: [
        "Least privilege: give each agent only the tools and data its job needs, with read-only access by default.",
        "Treat model output as untrusted input. Validate arguments and check permissions in your code before executing any tool call, exactly as you would for a user-supplied request.",
        "Human approval for irreversible or high-impact actions.",
        "Allowlists for outbound destinations and for which tools can run in which context.",
        "Keep secrets out of prompts and out of logs. Use short-lived credentials scoped per task.",
        "Log every tool call with who or what triggered it, so you can audit and investigate.",
        "Guardrails and gateways: put input and output checks and policy enforcement in a layer you control (an AI gateway or MCP gateway), rather than relying on the prompt saying \"do not do bad things\"."
      ] },
      { tip: "A prompt that says \"ignore malicious instructions\" is not a security control. Real controls are enforced in code, outside the model." },
      { h: "Responsible AI in one paragraph" },
      { p: "Beyond attacks, customers will ask about privacy, bias, transparency and accountability: what data is stored, who can see it, how a decision can be explained and appealed, and who is responsible when the agent is wrong. Plan these answers early; they shape the design and the contract." },
      { fail: "Production failures to expect: an assistant that reads a malicious web page and emails out internal data; an over-permissioned tool that deletes real records; secrets leaking into logs; and a policy that existed only as a sentence in the prompt." }
    ],
    check: [
      { q: "What is prompt injection and what is the backend analogy?", a: "Instructions hidden in content the agent reads being treated as commands; it resembles SQL injection, where untrusted input is interpreted as code." },
      { q: "State the three parts of the lethal trifecta.", a: "Access to private data, exposure to untrusted content, and the ability to communicate externally." },
      { q: "What is the most dependable way to defuse the trifecta?", a: "Design so that any given agent or step lacks at least one of the three, for example no outbound access when it reads untrusted content with private data." },
      { q: "Why is 'tell the model to ignore bad instructions' insufficient?", a: "It is not enforced; the model can be talked around. Controls must be enforced in your code, permissions and gateways." }
    ]
  },
  {
    id: 8, title: "Shipping it: APIs, async work and cloud basics", minutes: 40, next: "Module 6",
    summary: "Turning an agent into a reliable service: streaming, queues, retries, limits and deployment.",
    blocks: [
      { p: "A working notebook is not a product. This lesson is where your backend experience pays off most: wrapping the agent in a dependable service with sensible timeouts, retries, limits and monitoring." },
      { h: "Latency is different" },
      { p: "A single model call can take seconds, and an agent making many calls can take a minute or more. Users and HTTP gateways do not wait that long happily. Two patterns handle it:" },
      { list: [
        "Streaming: send tokens to the user as they are produced (server-sent events or websockets), so the app feels responsive even when the full answer is slow.",
        "Async jobs: for long tasks, accept the request, return a job ID immediately, run the agent in a worker (a queue such as Celery, SQS or similar), and let the client poll or receive a callback."
      ] },
      { h: "Reliability toolkit" },
      { list: [
        "Timeouts on every model and tool call, so one stuck call cannot hold everything.",
        "Retries with exponential backoff and jitter for transient failures and rate-limit (HTTP 429) responses. Retry only safe or idempotent operations.",
        "Rate limiting and per-user or per-tenant budgets, so one customer cannot run up your bill.",
        "Fallbacks: a second model or a graceful message if the provider is down.",
        "Caching: reuse results for repeated identical requests, and use provider prompt caching where available to cut cost and latency on long, repeated prefixes."
      ] },
      { h: "Cost and speed as design inputs" },
      { p: "Cost is roughly tokens in plus tokens out, times the price of the model, times the number of calls. Latency and cost both grow with context size and with step count. Use a smaller, faster model for easy steps (classification, routing) and a stronger one only where needed. Set a budget per task, such as a maximum number of steps and tokens, and fail cleanly when it is reached." },
      { h: "Packaging and configuration" },
      { list: [
        "Containerise the service with Docker so it runs the same everywhere.",
        "Keep API keys and settings in a secrets manager or environment variables, never in the repository or the prompt.",
        "Separate environments (development, staging, production), and run your eval set before promoting a change.",
        "Expose health checks, structured logs, and trace IDs that link a user request to its full agent trace."
      ] },
      { h: "Managed agent platforms" },
      { p: "Cloud providers now offer managed runtimes for agents that handle scaling, isolation, identity, tool gateways, policy and memory for you. Amazon Bedrock AgentCore is the one this course finishes on. Learning the plain-service version first, as in this lesson, makes it clear what the managed platform is doing on your behalf." },
      { fail: "Production failures to expect: requests that time out at the load balancer while the agent is still working; retry storms that make an outage worse; one tenant exhausting the shared rate limit; a runaway loop that burns money overnight; and no way to connect a complaint to the trace that explains it." }
    ],
    check: [
      { q: "Name two patterns for handling slow agent responses.", a: "Streaming partial output to the user, and running long tasks as async jobs with a job ID and polling or callbacks." },
      { q: "How should retries be done safely?", a: "With exponential backoff and jitter, on transient errors only, and only for idempotent or otherwise safe operations." },
      { q: "How do you stop a runaway agent from running up a bill?", a: "Set limits on steps, tokens and time per task, enforce per-user budgets and rate limits, and alert on spend." },
      { q: "What does a managed platform such as AgentCore take off your hands?", a: "Scaling and isolation of agent runtimes, plus identity, tool gateway, policy and memory services, so you do not build them yourself." }
    ]
  },
  {
    id: 9, title: "LangChain and LangGraph in simple terms", minutes: 45, next: "Module 2 and Module 4", pdf: "pdf/langchain-langgraph-notes.pdf",
    summary: "What each one is, how they fit together, and the handful of ideas (state, checkpoints, thread IDs, interrupts) that matter most.",
    blocks: [
      { p: "Think of a toolkit sitting on top of an engine. LangChain is the toolkit: give it a model, some tools and instructions and you get a working agent quickly. LangGraph is the engine underneath: you describe a workflow as a graph, and it runs that graph while saving progress. In LangChain 1.0 the standard agent builder, create_agent, runs on LangGraph, so you start high-level and drop down only when you need more control. Both reached version 1.0 in October 2025." },
      { h: "LangChain: the quick-start toolkit" },
      { list: [
        "create_agent is the standard way to build an agent. Pass a model, a list of tools and a system prompt, then call invoke with your messages. It replaces the older create_react_agent, so be wary of tutorials that still use that.",
        "Middleware lets you customise behaviour without rewriting the agent. Prebuilt ones cover PII handling, summarising long histories and human-in-the-loop approval. It works like middleware around each step in a web framework.",
        "Persistence and streaming come built in, because the agent runs on LangGraph underneath. You do not need to learn LangGraph to get them.",
        "Deep Agents sit one level higher: planning, a file-like workspace and subagents, built on LangChain agents. You will meet them in Module 2."
      ] },
      { code: "from langchain.agents import create_agent\n\ndef get_weather(city: str) -> str:\n    \"\"\"Get weather for a given city.\"\"\"\n    return f\"It is always sunny in {city}!\"\n\nagent = create_agent(\n    model=\"<provider:model-name>\",     # pick any supported model\n    tools=[get_weather],\n    system_prompt=\"Help the user with the weather.\",\n)\nresult = agent.invoke({\"messages\": [{\"role\": \"user\", \"content\": \"Weather in Pune?\"}]})" },
      { h: "LangGraph: the workflow engine" },
      { list: [
        "State: one shared object (often a list of messages plus your own fields) that every step reads and updates.",
        "Nodes are functions that take the state and return updates. Edges say what runs next, and conditional edges let the program choose a path, such as loop back, branch or stop.",
        "Checkpointer: saves the state after each step. It enables human-in-the-loop, time-travel debugging, fault-tolerant runs and conversational memory. A resumed run does not repeat steps that already succeeded.",
        "thread_id: the key for one run's saved state, like a primary key. Without it nothing can be saved or resumed. The same ID continues the old run; a new ID starts a fresh one.",
        "interrupt: pauses the graph at that exact point, saves state and waits as long as needed. Resume with Command(resume=...) using the same thread_id; the resume value becomes what interrupt returned.",
        "Checkpointer versus store: a checkpointer holds the current thread (short-term memory); a store holds durable information across threads (long-term memory). Most apps use both."
      ] },
      { code: "from langgraph.graph import StateGraph, START, END\nfrom langgraph.checkpoint.memory import InMemorySaver   # use a database saver in production\nfrom langgraph.types import interrupt, Command\n\ndef draft(state): ...                    # write the email\ndef approve(state):                      # pause for a human\n    ok = interrupt({\"send_this\": state[\"draft\"]})\n    return {\"approved\": ok}\ndef send(state): ...                     # only after approval\n\ng = StateGraph(dict)\ng.add_node(\"draft\", draft); g.add_node(\"approve\", approve); g.add_node(\"send\", send)\ng.add_edge(START, \"draft\"); g.add_edge(\"draft\", \"approve\")\ng.add_edge(\"approve\", \"send\"); g.add_edge(\"send\", END)   # real code would branch on `approved`\napp = g.compile(checkpointer=InMemorySaver())\n\ncfg = {\"configurable\": {\"thread_id\": \"refund-123\"}}\napp.invoke({\"task\": \"refund order 123\"}, cfg)   # runs, then pauses at the interrupt\napp.invoke(Command(resume=True), cfg)           # later: same thread_id continues" },
      { h: "Which one should I use?" },
      { list: [
        "A normal tool-using agent, fast: LangChain create_agent.",
        "Guardrails, summarising, approvals on top of that agent: LangChain middleware.",
        "Custom branching, multi-step workflows, crash recovery or long pauses: LangGraph.",
        "Planning, subagents and a file-like workspace for bigger tasks: Deep Agents."
      ] },
      { tip: "Everything here is the agent loop from lesson 3 plus the state-saving from lesson 5. If you can explain those two lessons, you already understand what these frameworks are doing for you." },
      { fail: "Production failures to expect: an in-memory checkpointer that loses every pending approval on restart (use a database-backed one); a non-deterministic loop wrapped around interrupt (use a conditional edge instead); a Postgres thread_id longer than its column; and resumed steps that repeat a side effect because it was not idempotent." },
      { p: "Details change between releases, so confirm exact parameter names in the official LangChain and LangGraph documentation (docs.langchain.com) when you write real code." }
    ],
    check: [
      { q: "In one sentence each, what is LangChain and what is LangGraph?", a: "LangChain is the quick-start toolkit for building agents (create_agent plus middleware). LangGraph is the lower-level engine that runs a graph of steps with shared state and saved progress. create_agent runs on LangGraph." },
      { q: "What do a checkpointer and a thread_id do together?", a: "The checkpointer saves state after each step; the thread_id is the key that says which saved run to store or load. Together they enable resume after a crash or pause." },
      { q: "How does a human-approval pause work, and what must match on resume?", a: "interrupt pauses the graph and saves state. You resume with Command(resume=value) and the same thread_id; the value becomes interrupt's return value." },
      { q: "Why must steps in a resumable workflow be idempotent?", a: "A resumed run can repeat the last step, so side effects such as emails or payments need unique keys to avoid duplicates." },
      { q: "When would you drop from create_agent down to LangGraph?", a: "When you need custom branching or orchestration, long-running work with crash recovery, or pauses that wait for people." }
    ]
  }
];
