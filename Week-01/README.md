# Week 1: HTTP, REST, auth

**Phase 1, Months 1-2: Engineering foundations**
**Time:** about 10 hrs (3 theory, 5 practice, 1 explain, 1 review)

## This week's slice

- Theory: HTTP, REST, auth (OAuth2, API keys, SSO)
- Practice: first piece of the Phase 1 API. A small REST service with API-key auth, built in Node.js with TypeScript and Fastify. Later weeks add the CSV ingest, the third-party API and Postgres.

## Files in this folder

- [01-http-and-rest.md](01-http-and-rest.md): requests, responses, status codes, REST design
- [02-auth.md](02-auth.md): API keys, OAuth2, SSO, and how they differ
- [03-http-experiments.md](03-http-experiments.md): seven predict-then-run experiments on HTTP and REST
- [api/](api/): the build

## Theory (3h)

1. Read [01-http-and-rest.md](01-http-and-rest.md) and [02-auth.md](02-auth.md).
2. Run a few `curl -v` requests against any public API and read the raw request and response.
3. Skim one reference, such as MDN's HTTP overview and the OAuth 2.0 simplified guide. Links not verified; search for current versions.
4. Write a 5-line summary in your own words (below).

## Practice (5h)

See [api/README.md](api/README.md). Run the service, then do the experiments listed there. Commit after each session.

## Explain (1h)

Record yourself explaining to a non-technical customer: "What happens when I log in to a website, and why can't a stranger see my data?" Note the recording location below.

## Review (1h)

Fill in the log below.

## End-of-week check

- What is the difference between 401 and 403?
- Why is `PUT` idempotent and `POST` usually not?
- Why does OAuth2 use short-lived access tokens plus refresh tokens instead of one long-lived key?
- Where should an API key live, and where must it never live?

## My 5-line summary

1.
2.
3.
4.
5.

## Explain recording

Location:

## Review log

- What broke:
- What I would change:
- Open questions:

## Notes (what surprised you)

-
