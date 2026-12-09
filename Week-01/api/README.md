# Week 1 build: tickets API with API-key auth

A small Node.js service using TypeScript, [Fastify](https://fastify.dev) for HTTP and [zod](https://zod.dev) for validation. Storage is in memory; it resets on restart. It exists to practice HTTP semantics and auth, and becomes the base for the Phase 1 CSV and Postgres work.

## Files

- [src/app.ts](src/app.ts): `buildApp()` with auth and routes. Kept separate from the server so tests can call it without opening a port.
- [src/server.ts](src/server.ts): starts the server.
- [src/app.test.ts](src/app.test.ts): tests using Fastify's `inject`, vitest as the runner.

## Run

Needs Node 20 or later (checked on 22).

```
npm install
API_KEYS="reader:read,writer:read+write" npm start
```

On Windows PowerShell:

```
$env:API_KEYS = "reader:read,writer:read+write"
npm start
```

The server listens on http://127.0.0.1:3000 (override with `PORT`).

```
npm test            # run the tests
npm run typecheck   # tsc --noEmit
```

## Try it with curl

```
curl -i http://127.0.0.1:3000/tickets
curl -i -H "Authorization: Bearer reader" http://127.0.0.1:3000/tickets
curl -i -X POST -H "Authorization: Bearer reader" -H "Content-Type: application/json" -d '{"title":"x","priority":"low"}' http://127.0.0.1:3000/tickets
curl -i -X POST -H "Authorization: Bearer writer" -H "Content-Type: application/json" -d '{"title":"Printer down","priority":"high"}' http://127.0.0.1:3000/tickets
```

Predict the status code of each before you run it. They should be 401, 200, 403, 201. (On Windows `cmd`, use double quotes with escaped inner quotes for the `-d` body.)

## Experiments

1. Send the same `DELETE` twice. Compare the status codes and the final state.
2. Send the same `POST` twice. How many tickets exist? Now add idempotency-key support: if the same `Idempotency-Key` header arrives again, return the original ticket instead of creating another.
3. Add `PATCH /tickets/:id` for partial updates, including a `status` change.
4. Add paging to `GET /tickets` (`limit` and `offset`) and return a total count.
5. Add a consistent error body (`{"error": {"code": ..., "message": ...}}`) for all 4xx responses.
6. Add a `429` rate limit per key with a `Retry-After` header.
7. Stretch: sketch (do not build) how this API would accept OIDC login instead of API keys. Which parts change?

## Known limits

- State is per process. With several workers each would hold its own tickets.
- Keys are loaded from an environment variable at startup. There is no rotation or revocation without a restart.
- Verified 2026-12-08: the 6 tests pass, `tsc` is clean, and the four `curl` calls above return 401, 200, 403, 201 against a running server.
