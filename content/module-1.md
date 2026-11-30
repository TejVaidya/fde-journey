---
id: 1
title: LLM and API foundations
weeks: Weeks 1-3
outcome: Call an LLM API reliably, control what comes back, and explain cost and latency to a customer.
lab: A FastAPI service that takes document text and returns validated JSON, using tool use, streaming and prompt caching. Log tokens and cost per request and keep a 15-document test set.
---
## Core concepts
- **Tokens and context window:** You pay and wait per token. The window is the model's working memory, and very long inputs make it miss details in the middle.
- **Message structure:** System prompt, alternating user and assistant turns, max_tokens, and the stop reason that tells you why generation ended.
- **Prompting that works:** Explicit instructions, a few worked examples, XML-style tags to separate inputs, and at least one negative example.
- **Structured output:** Define a JSON schema or a tool, validate with Pydantic, and retry with the validation error fed back.
- **Tool use loop:** The model asks for a tool call, your code runs it, you return the result. The model never executes anything itself.
- **Cost and latency levers:** Streaming, prompt caching (keep the stable prefix first), batch APIs, and smaller models for easy steps.
- **Context engineering:** Deciding what goes in the window and in what order; trimming and summarising history.
- **Extended thinking:** Worth the extra tokens for hard multi-step reasoning, wasteful for extraction.

## How it fails in production
- Invented fields or values that look valid but are wrong.
- Output cut off at max_tokens and parsed as if complete.
- Retries that repeat a non-idempotent side effect.
- A changing timestamp at the top of the prompt that defeats caching.
- A prompt edit that quietly regresses an old case.

## Resources
- Anthropic Academy: AI Fluency; Building with the Claude API (do its RAG section in Module 2).
- Anthropic prompt engineering overview: https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- DeepLearning.AI short courses on prompting and structured outputs.

## Lab
A FastAPI service that takes document text and returns validated JSON, using tool use, streaming and prompt caching. Log tokens and cost per request and keep a 15-document test set.

## Exit self-test
1. Why does a changing timestamp at the start of a system prompt hurt prompt caching?
2. How do you make sure a response matches your schema, and what happens when it does not?
3. A customer's monthly bill doubled. Name three places you look.
4. When is extended thinking worth its cost?
5. What does a max_tokens stop reason mean for the code that reads the output?
