---
id: 5
title: Production and enterprise integration
weeks: Weeks 12-14
outcome: Deploy an LLM system into a customer-style AWS environment and pass the questions an IT and security team will ask.
lab: Deploy the Module 3 agent on AWS with a queue, SSO or API-key auth, infrastructure as code, a monitoring dashboard and a spend alert. Write a runbook and a one-page data-flow diagram, then have a peer review them as if they were the customer's security team.
---
## Core concepts
- **Where the model runs:** The vendor API directly, or through a cloud service such as Amazon Bedrock when data must stay inside the customer's cloud account. Know the trade-offs in latency, features and approval effort.
- **Async by default:** LLM calls take seconds. Use a queue and workers (Celery with Redis, or SQS), job status endpoints, and streaming to the UI.
- **Rate limits and resilience:** Token-per-minute limits, backoff with jitter, circuit breakers, and a fallback model or degraded mode.
- **Identity and access:** SSO (OIDC or SAML), per-user permissions carried through to retrieval and tools, and service roles with least privilege.
- **Network and data:** VPC endpoints or private connectivity, encryption in transit and at rest, data residency, retention and deletion.
- **Infrastructure as code and CI/CD:** Terraform or CDK, environments, secrets management, rollbacks.
- **Monitoring and cost:** Dashboards for latency, error rate, tokens and spend, with alerts on spend spikes.
- **Legacy integration:** REST, SOAP, database views, SFTP drops and CSV exports. Most customer systems are not clean APIs, and you adapt to them.
- **Handover:** Runbook, architecture diagram, on-call notes and a training session for the customer's team.

## How it fails in production
- Synchronous calls time out behind a load balancer.
- A retry storm after a provider outage burns the rate limit.
- The security review blocks launch because data flow was never documented.
- A cost spike nobody sees until the invoice arrives.
- The system works, but nobody at the customer can operate it.

## Resources
- AWS docs for Bedrock, SQS and VPC endpoints; your Solutions Architect course for networking and IAM.
- Terraform or CDK getting-started guides; the Anthropic docs on rate limits and batch processing.

## Lab
Deploy the Module 3 agent on AWS with a queue, SSO or API-key auth, infrastructure as code, a monitoring dashboard and a spend alert. Write a runbook and a one-page data-flow diagram, then have a peer review them as if they were the customer's security team.

## Exit self-test
1. Why use a queue for LLM work, and what does the user see while they wait?
2. A customer says data must not leave their AWS account. What are your options?
3. How do per-user permissions travel from login to retrieval to tool calls?
4. Describe your response to a two-hour provider outage.
5. What goes in a handover pack so the customer can run this without you?
