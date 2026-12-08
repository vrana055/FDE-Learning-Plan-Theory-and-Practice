# FDE Learning Plan: Theory + Practice

12 months, about 10 hrs/week. Every theory block is paired with something you build.

## How to study

| Weekly hours | What |
|---|---|
| 3 | **Theory:** read or watch, then write a 5-line summary in your own words |
| 5 | **Practice:** build the paired project; commit code every session |
| 1 | **Explain:** teach the week's idea out loud as if to a non-technical customer (record it) |
| 1 | **Review:** log what broke, what you'd change, open questions |

Rule: if you can't explain it simply and can't build it, you haven't learned it yet.

## Months 1-2: Engineering foundations

**Theory**
- HTTP, REST, auth (OAuth2, API keys, SSO)
- Relational data modeling, indexes, transactions
- Distributed systems basics: retries, idempotency, queues, failure modes
- Docker and cloud fundamentals
- Book: *Designing Data-Intensive Applications* (Kleppmann), chapters 1-4 and 7-8

**Practice**
- Build an API that ingests a messy CSV and a third-party API, normalizes it into Postgres
- Add retries, idempotent writes, structured logs, tests
- Dockerize and deploy to one cloud
- Write a README a stranger could follow

**Gate:** someone else can deploy your service from the README alone.

## Months 3-4: LLM fundamentals and RAG

**Theory**
- How transformers and tokenization work at a conceptual level; context windows and their limits
- Prompting patterns, structured outputs, tool calling
- Embeddings, similarity search, chunking trade-offs, hybrid search, reranking
- Why retrieval fails: bad chunks, missing metadata, stale data
- Read the provider docs end to end (e.g. docs.claude.com prompt engineering and tool use guides)

**Practice**
- Build RAG over a real document set (policies, manuals, filings)
- Write a 50+ question/answer eval set with source pages
- Compare 3 chunking strategies and 2 retrieval setups; record accuracy, latency, cost
- Add citations to every answer

**Gate:** a results table showing which change moved accuracy and by how much.

## Months 5-6: Agents, evals, safety

**Theory**
- Workflows vs agents: when a fixed pipeline beats an autonomous loop
- Tool design, MCP, state and memory, error recovery
- Evaluation: golden sets, LLM-as-judge pitfalls, regression testing
- Security: prompt injection, PII, least-privilege access, audit logs
- Read Anthropic's "Building effective agents" and OWASP's LLM risk list

**Practice**
- Build an agent that completes a real multi-step workflow (e.g. support-ticket triage and drafting a reply)
- Add a human approval step before any write action
- Tracing: log every tool call, cost per task, failure category
- Red-team it: try 20 injection attempts and fix what breaks

**Gate:** an eval suite that runs on every change and catches a regression you introduce on purpose.

## Months 7-8: Customer skills in the field

**Theory**
- Discovery interviews: ask about past behavior, not opinions (*The Mom Test*, Fitzpatrick)
- Scoping: problem statement, success metric, constraints, out-of-scope list
- Change management and adoption: why tools get ignored
- Technical storytelling and writing for executives

**Practice**
- Find one real user or small team; run 3 discovery interviews
- Write a one-page scope doc and get sign-off
- Ship an MVP in 3-4 weeks; weekly demo to the user
- Measure before/after (time saved, errors, adoption)

**Gate:** a case study with a real metric and a quote from the user.

## Months 9-10: Depth and domain

**Theory**
- Pick one domain (finance, healthcare, logistics, government); learn its vocabulary, workflows, regulations
- Enterprise realities: SSO, VPCs, data residency, procurement, compliance (SOC 2, HIPAA where relevant)
- Cost and latency optimization, caching, model selection

**Practice**
- Rebuild your agent for the chosen domain with realistic constraints (on-prem data, restricted network, audit trail)
- Add a monitoring dashboard and a runbook for failures
- Write a postmortem for one real failure you caused

**Gate:** you can describe your project's architecture, risks and costs to a security reviewer.

## Months 11-12: Interview prep

**Theory**
- Coding interview fundamentals (arrays, hashing, graphs, SQL) in Python
- System design for integration-heavy products
- Company research: product, customers, recent deployments

**Practice**
- 2 mock case studies per week: vague prompt, 45 minutes, diagram live, talk through trade-offs
- 1 timed coding session per week
- Record and review yourself explaining a project in 5 minutes
- Apply in waves; use early interviews as practice

**Gate:** three mock case studies in a row where you scope before you solve.

## Note on resources

Book and doc names are well-known references, but current editions and links were not verified. Use them as starting points and swap in newer material as you find it.
