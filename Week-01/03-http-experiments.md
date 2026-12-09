# HTTP and REST experiments

Hands-on companion to [01-http-and-rest.md](01-http-and-rest.md). For each one: write your prediction first, run it, then record what you saw. Mismatches are where the learning is.

**Windows note:** in PowerShell, `curl` is an alias for something else. Type `curl.exe`. In Git Bash, plain `curl` works. The commands below use `curl`.

Experiments 1 and 2 use https://httpbin.org, a public service made for this (availability not guaranteed). Experiments 3 to 7 use your local API from [api/README.md](api/README.md):

```
cd api
npm install
API_KEYS="reader:read,writer:read+write" npm start
```

---

## 1. Read a raw request and response

```
curl -v https://httpbin.org/get
```

Lines starting with `>` are what you sent, `<` is what came back.

- Find: method, path, `Host` header, status line, `content-type`.
- Predict: which header tells the client how to parse the body?
- Then try `curl -v -H "Accept: text/html" https://httpbin.org/get`. Did the request change? Did the response?

Saw:

## 2. Status codes and who is at fault

```
curl -s -o /dev/null -w "%{http_code}\n" https://httpbin.org/status/404
```

Run it for 200, 201, 204, 404, 429, 503. For each, say: success, client error or server error, and should a client retry?

Saw:

Answer key (collapsed):

<details>
<summary>Check</summary>

200, 201, 204 are success. 404 is a client error, do not retry. 429 is a client error, but retry after the `Retry-After` delay. 503 is a server error, retry with backoff.

</details>

## 3. 401 versus 403

```
curl -i http://127.0.0.1:3000/tickets
curl -i -H "Authorization: Bearer wrongkey" http://127.0.0.1:3000/tickets
curl -i -X POST -H "Authorization: Bearer reader" -H "Content-Type: application/json" -d '{"title":"x","priority":"low"}' http://127.0.0.1:3000/tickets
```

- Predict all three codes before running.
- Look at the first response's `www-authenticate` header. What is the server telling the client to do?
- Which of these three would be fixed by getting a different key, and which by getting a different key *with more scope*?

Saw:

## 4. POST is not idempotent

Run this twice:

```
curl -i -X POST -H "Authorization: Bearer writer" -H "Content-Type: application/json" -d '{"title":"dup","priority":"low"}' http://127.0.0.1:3000/tickets
```

Then list the tickets:

```
curl -s -H "Authorization: Bearer writer" http://127.0.0.1:3000/tickets
```

- Predict: how many tickets?
- Look at the `location` header on each 201 response. What would a client use it for?
- Connect it to the note: this is the "connection dropped, did my order go through?" problem. The fix is the idempotency-key experiment in [api/README.md](api/README.md).

Saw:

## 5. DELETE: same state, different response

```
curl -i -X DELETE -H "Authorization: Bearer writer" http://127.0.0.1:3000/tickets/1
curl -i -X DELETE -H "Authorization: Bearer writer" http://127.0.0.1:3000/tickets/1
```

- Predict both codes. The expected answer is 204 then 404.
- Is that idempotent? Idempotent is about server state, not the response. Check the state with `GET /tickets/1`.
- A design question to think about: would you rather the second call returned 204? What does a retrying client prefer?

Saw:

## 6. 422 versus 400, and a malformed body

```
# valid JSON, invalid value
curl -i -X POST -H "Authorization: Bearer writer" -H "Content-Type: application/json" -d '{"title":"x","priority":"banana"}' http://127.0.0.1:3000/tickets

# empty title
curl -i -X POST -H "Authorization: Bearer writer" -H "Content-Type: application/json" -d '{"title":"","priority":"low"}' http://127.0.0.1:3000/tickets

# not valid JSON at all
curl -i -X POST -H "Authorization: Bearer writer" -H "Content-Type: application/json" -d '{"title":' http://127.0.0.1:3000/tickets
```

- Predict the code for each. The first two are validation failures. The third fails earlier, in the JSON parser, so you will likely see a different code.
- Read the `details` array in the first response. Is it good enough for a client developer to fix their request?

Saw:

## 7. Same URL, different method

```
curl -i -H "Authorization: Bearer writer" http://127.0.0.1:3000/tickets/1
curl -i -X PUT -H "Authorization: Bearer writer" -H "Content-Type: application/json" -d '{"title":"edited","priority":"high"}' http://127.0.0.1:3000/tickets/1
curl -i -X PATCH -H "Authorization: Bearer writer" -H "Content-Type: application/json" -d '{"priority":"low"}' http://127.0.0.1:3000/tickets/1
```

- Create a ticket first so id 1 exists (restart the server if you already deleted it).
- Predict: the PUT works. What happens with PATCH? The API has no PATCH route yet, so expect a 404.
- Add the route (experiment 3 in [api/README.md](api/README.md)), then rerun.
- Question: what does PUT do if you leave out `priority`? Compare to what PATCH should do.

Saw:

---

## Wrap-up

When done, answer in your own words:

1. Which result surprised you most?
2. For a retrying client, which of these calls are safe to repeat, and which need an idempotency key?
3. Copy the best finding into the "Notes (what surprised you)" section of [README.md](README.md).
