# HTTP and REST

## The concept

HTTP is a request/response protocol. The client sends one request; the server sends one response. The server keeps no memory between requests (stateless), so every request must carry everything needed to handle it, including who you are.

A request has:

- **Method**: what to do (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- **URL**: what to do it to (`/tickets/42?status=open`)
- **Headers**: metadata (`Authorization`, `Content-Type`, `Accept`)
- **Body**: optional payload, usually JSON

A response has a **status code**, headers, and an optional body.

```
POST /tickets HTTP/1.1
Host: api.example.com
Authorization: Bearer abc123
Content-Type: application/json

{"title": "Printer is down", "priority": "high"}
```

```
HTTP/1.1 201 Created
Location: /tickets/43
Content-Type: application/json

{"id": 43, "title": "Printer is down", "priority": "high", "status": "open"}
```

## REST in practice

REST is a style for HTTP APIs built around **resources** (nouns) and the standard methods.

| Action | Request | Success | Notes |
|---|---|---|---|
| List | `GET /tickets` | 200 | Add paging and filters as query params |
| Read one | `GET /tickets/43` | 200 | 404 if missing |
| Create | `POST /tickets` | 201 + `Location` | Server picks the id |
| Replace | `PUT /tickets/43` | 200 | Full replacement |
| Partial update | `PATCH /tickets/43` | 200 | Only changed fields |
| Delete | `DELETE /tickets/43` | 204 | No body |

Rules of thumb: plural nouns in URLs, no verbs (`/tickets/43/close` is a common pragmatic exception), JSON in and out, consistent error shape.

## Safe and idempotent methods

- **Safe**: does not change server state. `GET`, `HEAD`.
- **Idempotent**: doing it N times leaves the same state as doing it once. `GET`, `PUT`, `DELETE`.
- `POST` is neither. Two identical `POST`s create two tickets.

This matters a lot from Week 3 onward: when a network call times out, you do not know if it succeeded. Retrying an idempotent call is safe; retrying a `POST` can create duplicates unless you add an idempotency key.

## Status codes you must know

| Code | Meaning | Typical use |
|---|---|---|
| 200 | OK | Successful read or update |
| 201 | Created | Successful `POST` |
| 204 | No Content | Successful `DELETE` |
| 400 | Bad Request | Malformed input |
| 401 | Unauthorized | Not authenticated: missing or bad credentials |
| 403 | Forbidden | Authenticated but not allowed |
| 404 | Not Found | Resource does not exist |
| 409 | Conflict | Duplicate or state conflict |
| 422 | Unprocessable | Well-formed but fails validation |
| 429 | Too Many Requests | Rate limited; honor `Retry-After` |
| 500 | Internal Server Error | Server bug |
| 502/503/504 | Upstream or availability problems | Safe to retry with backoff |

Families: 2xx success, 3xx redirect, 4xx the client's fault, 5xx the server's fault. Clients should retry 5xx and 429, not other 4xx.

## Why this matters for an FDE

Customer systems have messy APIs. You will constantly read raw requests, work out why one returned 403 instead of 401, and decide whether a failed call is safe to retry.

## Self-test

1. A client sends `DELETE /tickets/43` twice. What should the second response be, and is the server state the same?
2. You `POST` an order, the connection drops before the response arrives. Is it safe to retry? What would make it safe?
3. A request with a valid JSON body but `priority: "banana"` fails. Which code?

<details>
<summary>Answers</summary>

1. The first returns 204. The second can return 404 (or 204; both are acceptable designs). Server state is the same either way, which is what idempotent means. The response may differ.
2. Not safe by default; you may create a duplicate order. An idempotency key header that the server uses to deduplicate makes it safe.
3. 422 (or 400 if the API does not distinguish). The JSON is well-formed, but the value is invalid.

</details>
