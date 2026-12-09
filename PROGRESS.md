# Progress Tracker

Plan: [FDE Learning Plan Theory and Practice.md](FDE%20Learning%20Plan%20Theory%20and%20Practice.md)

## Resume here

**Current phase:** 1 (Months 1-2: Engineering foundations)
**Current week:** 1 (HTTP, REST, auth)
**Next step:** Read the Week 1 notes, run the `curl` examples and experiments in `Week-01/api/`, then fill in the 5-line summary and end-of-week check.
**Last updated:** 2026-12-08

To resume, tell Claude: "Resume from PROGRESS.md".

## Status key

- [ ] not started
- [~] in progress
- [x] done

## Weekly template

Each week is tracked as:

- [ ] Theory (3h): read or watch, 5-line summary in own words
- [ ] Practice (5h): paired build, code committed
- [ ] Explain (1h): out-loud explanation to a non-technical customer, recorded
- [ ] Review (1h): what broke, what I'd change, open questions
- Surprised me:

## Phase 1: Months 1-2, Engineering foundations [~]

### Week 1: HTTP, REST, auth [~]
- [x] Notes written: [HTTP and REST](Week-01/01-http-and-rest.md), [auth](Week-01/02-auth.md)
- [ ] Theory (3h): notes read, 5-line summary written
- [x] Build scaffolded: [tickets API](Week-01/api/) in Node/TypeScript (Fastify) with API-key auth, 6 tests passing
- [ ] Practice (5h): run the service, do the experiments, commit
- [ ] Explain (1h): recorded
- [ ] Review (1h): logged
- [ ] End-of-week check answered
- Surprised me:

Theory
- [~] HTTP, REST, auth (OAuth2, API keys, SSO): Week 1
- [ ] Relational data modeling, indexes, transactions
- [ ] Distributed systems basics: retries, idempotency, queues, failure modes
- [ ] Docker and cloud fundamentals
- [ ] Book: Designing Data-Intensive Applications, ch. 1-4 and 7-8

Practice
- [ ] API that ingests a messy CSV and a third-party API, normalizes into Postgres
- [ ] Retries, idempotent writes, structured logs, tests
- [ ] Dockerized and deployed to one cloud
- [ ] README a stranger could follow

- [ ] **Gate:** someone else can deploy the service from the README alone

## Phase 2: Months 3-4, LLM fundamentals and RAG [ ]

Theory
- [ ] Transformers, tokenization, context windows (conceptual)
- [ ] Prompting patterns, structured outputs, tool calling
- [ ] Embeddings, similarity search, chunking trade-offs, hybrid search, reranking
- [ ] Why retrieval fails: bad chunks, missing metadata, stale data
- [ ] Provider docs end to end (prompt engineering, tool use)

Practice
- [ ] RAG over a real document set
- [ ] 50+ question/answer eval set with source pages
- [ ] 3 chunking strategies x 2 retrieval setups compared (accuracy, latency, cost)
- [ ] Citations on every answer

- [ ] **Gate:** results table showing which change moved accuracy and by how much

## Phase 3: Months 5-6, Agents, evals, safety [ ]

Theory
- [ ] Workflows vs agents
- [ ] Tool design, MCP, state and memory, error recovery
- [ ] Evaluation: golden sets, LLM-as-judge pitfalls, regression testing
- [ ] Security: prompt injection, PII, least privilege, audit logs
- [ ] Read "Building effective agents" and the OWASP LLM risk list

Practice
- [ ] Agent that completes a real multi-step workflow
- [ ] Human approval before any write action
- [ ] Tracing: every tool call, cost per task, failure category
- [ ] Red-team with 20 injection attempts, fix what breaks

- [ ] **Gate:** eval suite runs on every change and catches a deliberate regression

## Phase 4: Months 7-8, Customer skills in the field [ ]

Theory
- [ ] Discovery interviews (The Mom Test)
- [ ] Scoping: problem, success metric, constraints, out-of-scope
- [ ] Change management and adoption
- [ ] Technical storytelling, writing for executives

Practice
- [ ] 3 discovery interviews with a real user or team
- [ ] One-page scope doc, signed off
- [ ] MVP shipped in 3-4 weeks, weekly demos
- [ ] Before/after measurement

- [ ] **Gate:** case study with a real metric and a user quote

## Phase 5: Months 9-10, Depth and domain [ ]

Theory
- [ ] One domain: vocabulary, workflows, regulations
- [ ] Enterprise realities: SSO, VPCs, data residency, procurement, compliance
- [ ] Cost and latency optimization, caching, model selection

Practice
- [ ] Agent rebuilt for the domain with realistic constraints
- [ ] Monitoring dashboard and failure runbook
- [ ] Postmortem for one real failure

- [ ] **Gate:** can describe architecture, risks and costs to a security reviewer

## Phase 6: Months 11-12, Interview prep [ ]

Theory
- [ ] Coding fundamentals in Python (arrays, hashing, graphs, SQL)
- [ ] System design for integration-heavy products
- [ ] Company research

Practice
- [ ] 2 mock case studies per week
- [ ] 1 timed coding session per week
- [ ] Recorded 5-minute project explanation, reviewed
- [ ] Applications sent in waves

- [ ] **Gate:** three mock case studies in a row where I scope before I solve

## Session log

| Date | Week | What happened |
|---|---|---|
| 2026-12-08 | 0 | Set up repo structure (CLAUDE.md, PROGRESS.md, README.md) modeled on AI-Developer-Learning-Plan. |
| 2026-12-08 | 1 | Wrote Week 1 notes (HTTP/REST, auth) and the tickets API build with tests (6 passing). Nothing run by the user yet. |
| 2026-12-08 | 1 | Switched the Week 1 build from Python/FastAPI to Node/TypeScript/Fastify. Tests, typecheck and curl checks pass. |
