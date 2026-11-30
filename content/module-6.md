---
id: 6
title: Deploy on AgentCore and lead the engagement
weeks: Weeks 16-19
covers: Topics 12 and 9: deploying LangGraph agents with AWS Bedrock AgentCore Runtime, Gateway, Policy and Memory; leading AI initiatives from discovery and metrics to governance, responsible AI and handover
outcome: Deploy a LangGraph agent swarm on AWS Bedrock AgentCore as an enterprise-grade product, and lead the customer engagement from discovery to handover with metrics, governance and a clear case study.
lab: Capstone: an enterprise-grade product for a fictional customer, built as a LangGraph agent swarm and deployed on AgentCore Runtime. Write a discovery brief with the success metric first. Use Gateway for tools, Memory for context, Policy rules, evals and tracing, human approval for risky steps, and an AI gateway in front of the models. Deliver a governance and responsible-AI pack, a runbook and handover plan, a 5-minute demo recording, a 1,000-word case study, and two recorded mock customer sessions.
---
## Core concepts
- **AgentCore Runtime:** Serverless hosting for agents built with any framework or model. Package the LangGraph agent, deploy it, and call it per user session. Know how sessions, scaling and VPC connectivity work.
- **AgentCore Gateway:** Turns APIs and Lambda functions into tools that agents call through one managed endpoint, and fronts MCP servers. It is where tool authentication and access control live.
- **AgentCore Memory:** Managed short-term and long-term memory that works with LangGraph and LangChain. Scope it per user and session, and understand what is stored.
- **AgentCore Policy:** Deterministic rules, written in the Cedar policy language, that allow or block agent actions outside the agent's own code. Check current availability, because Policy launched in preview.
- **Identity and observability:** Use AgentCore Identity for who the agent acts as, and send traces and logs to CloudWatch or Langfuse so you can debug and audit.
- **Deployment as code:** Define Runtime, Gateway, Memory and IAM roles in Terraform or CDK, keep secrets out of the repo, and plan rollbacks.
- **Discovery and success metric:** Ask about the workflow, not the technology. Agree one business metric (minutes per claim, cost per case) and a baseline before building.
- **Governance and responsible AI:** Risk assessment, data protection obligations (such as India's DPDP Act or GDPR), human oversight rules, bias and error testing, audit logs, and an owner for incidents.
- **Handover:** Runbook, architecture diagram, on-call notes, eval suite, a training session, and a plan for who tunes the system after you leave.

## How it fails in practice
- Deploying without a metric, so "done" is an opinion.
- Gateway tools exposed with broad permissions and no Policy rules.
- Secrets or customer data baked into container images.
- A security review blocks launch because data flow was never documented.
- No handover, so the system stops being maintained when you leave.

## Resources
- Udemy FDE course: the sections on agents in production on AWS Bedrock AgentCore, and the capstone project.
- AgentCore overview: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html
- AgentCore Memory through a gateway: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-gateway-connector.html
- The Mom Test by Rob Fitzpatrick for discovery interviews.
- Your AWS Solutions Architect course for IAM and networking.

## Lab
Capstone: an enterprise-grade product for a fictional customer, built as a LangGraph agent swarm and deployed on AgentCore Runtime. Write a discovery brief with the success metric first. Use Gateway for tools, Memory for context, Policy rules, evals and tracing, human approval for risky steps, and an AI gateway in front of the models. Deliver a governance and responsible-AI pack, a runbook and handover plan, a 5-minute demo recording, a 1,000-word case study, and two recorded mock customer sessions.

## Exit self-test
1. What does each of AgentCore Runtime, Gateway, Memory and Policy do, and which would you put a customer's security review focus on?
2. Why is a Policy rule safer than a prompt instruction for blocking an action?
3. A customer says "we want an AI assistant". List your first five discovery questions.
4. What goes in a governance and responsible-AI pack?
5. What must a handover pack contain so the customer can run the system without you?
