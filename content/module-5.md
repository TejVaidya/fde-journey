---
id: 5
title: Security and enterprise architecture
weeks: Weeks 13-15
covers: Topics 10 and 11: securing agents against prompt injection and the lethal trifecta; data and integration architecture with an enterprise context layer and MCP gateway
outcome: Threat-model an agent, break the lethal trifecta by design, and draw the data and integration architecture an enterprise will approve.
lab: Threat-model your Module 4 agent and mark which of the three trifecta legs it has. Remove or isolate at least one leg. Put an AI gateway and a policy check in front of the model and tools, then run 20 prompt-injection and exfiltration test cases and record which defence stopped each. Finish with an architecture diagram and design doc for an enterprise context layer and MCP gateway for a fictional customer.
---
## Core concepts
- **Prompt injection:** Instructions hidden in content the model reads, which it may follow as if they came from the user. The root problem is mixing trusted and untrusted content in one context.
- **The lethal trifecta:** An agent that has access to private data, is exposed to untrusted content, and can communicate externally can be tricked into sending the data to an attacker. The reliable defence is to avoid having all three together.
- **Breaking the trifecta:** Remove the external channel, run untrusted content in a separate agent with no private data or tools, or require human approval before anything leaves the system.
- **Least privilege:** Give each tool its own narrow credential and scope. Never give one agent one broad key.
- **Guardrails and policies:** Input and output checks, allow-lists of actions, and deterministic policy rules enforced outside the model so a clever prompt cannot talk its way past them.
- **AI gateway:** A single layer in front of models that handles authentication, rate limits, cost budgets, logging, PII redaction, model routing and provider fallback.
- **Enterprise context layer:** A governed layer that gives agents consistent business meaning and data: a catalogue, definitions, access rules and lineage, so agents do not guess what "active customer" means.
- **MCP gateway:** A central entry point for MCP servers that handles authentication, tool allow-lists, per-user permissions, rate limits, audit logs and a registry of approved servers.
- **Integration patterns:** APIs, events, change data capture, database views and file drops. Plan for legacy systems, data quality, and permissions that must follow the user through every hop.

## How it fails in production
- An agent reads email or tickets, holds customer data, and can send messages, so one poisoned message exfiltrates records.
- Defences written only as prompt text, which attackers bypass.
- One broad service credential shared by every tool.
- MCP servers installed from anywhere with no review or logging.
- Agents querying raw tables and giving different answers to the same business question.

## Resources
- Udemy FDE course: the sections on responsible AI, security and guardrails, AI gateways and enterprise context layers.
- The lethal trifecta for AI agents: https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/
- OWASP Top 10 for LLM Applications.
- Anthropic docs on mitigating prompt injection and jailbreaks.
- Your Solutions Architect study for IAM, networking and data architecture.

## Lab
Threat-model your Module 4 agent and mark which of the three trifecta legs it has. Remove or isolate at least one leg. Put an AI gateway and a policy check in front of the model and tools, then run 20 prompt-injection and exfiltration test cases and record which defence stopped each. Finish with an architecture diagram and design doc for an enterprise context layer and MCP gateway for a fictional customer.

## Exit self-test
1. Name the three legs of the lethal trifecta and give an example agent that has all three.
2. Give three ways to break the trifecta without making the agent useless.
3. Why must policy checks live outside the model?
4. What does an AI gateway give a customer that direct API calls do not?
5. Sketch an MCP gateway and enterprise context layer, and say how a user's permissions travel through them.
