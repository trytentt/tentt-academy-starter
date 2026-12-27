# Module 5 framework

## Request, response, write back
- **Request:** method (GET reads, POST sends or searches, PATCH updates, DELETE removes), endpoint (base URL plus path), auth (usually a key in a header), body (what you want, in JSON).
- **Response:** status code plus body (usually JSON: the rows, often a count and a cursor).
- **Write back:** decide the fields and where they go before writing anything. Leave out fields that don't feed a rule, a person or a decision.

## Four things to find in any API's docs
1. Endpoint · 2. Method · 3. Auth · 4. Response. Then pages, rate limit and cost, and whether it sends webhooks.

Prompt to have Claude read them:
```
Read the [tool] API docs at [docs URL]. For the endpoint that [creates a company],
tell me the method, the auth, the required fields, what the response looks like,
the rate limit and how pages work. Quote the docs for each one.
```

## Auth
API key (copied from settings, sent in a header), bearer token (`Authorization: Bearer <token>`), OAuth (click Allow; many MCP connections). Keys in `.env`, `.env` in `.gitignore`.

## JSON
Object `{ }` = one record with named fields. Array `[ ]` = a list; first item is 0. Text in double quotes; numbers without; `true`/`false` lower case; `null` = unknown, keep blank, never 0. Paths: `results[1].domain` (Python `data["results"][1]["domain"]`, n8n `{{ $json.results[1].domain }}`).

## The five parts of every API script
1. Load the key · 2. Build the request · 3. Send it and check the status · 4. Read the JSON · 5. Save it or send it on.
Pages: limit and offset, or a cursor you send back. Stop rule: empty page or null cursor, and your own ceiling.

## Status codes
2xx worked. 400 request wrong (fields, formats). 401/403 key missing, wrong or not allowed. 404 wrong address. 429 too many requests: wait 1, 2, 4, 8 s (or Retry-After), retry, give up after five. 5xx their side: same as 429, log failures. Only 429 and 5xx are worth retrying.
Every loop gets a ceiling (MAX_ROWS). Test 5, then 25, then all. Log credits per run: credits per run times runs per month is what the flow costs to feed.

## Polling vs webhook
Polling: you ask on a schedule; fine when a delay doesn't matter (headcount monthly, job posts daily). Webhook: the other tool sends a POST to your URL when something happens; use when speed matters (form fill, reply, deal stage change). The URL is a secret. Webhooks can arrive twice (senders retry), so the receiver must cope.

## Keys
Company: domain, lower case, no https://, no www., no trailing slash. Person: work email, lower case. Form fill: submission ID. Rule: look it up, update if it's there, add if it's not. Clean the key the same way every time.
