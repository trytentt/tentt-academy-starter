# Module 5 breakdown

Built from the script and the written lesson (December 2026). Update from the recording once the video is out.

The module has a short video (under 5 minutes) and a written lesson under it in Tentt Academy. The video gives the idea and one live demo (Claude Code sends a webhook to webhook.site); the written lesson has the detail, including the full Google Sheet build.

## Video

**Intro.** Ledgerly (a made-up company selling spend-management software to finance teams) pulled a list in the data API lesson. It lives in a CSV on one laptop: nobody else can use it, it's out of date the day after, and running the pull twice doubles every row. The system needs data that lands where the team works, updates itself, and has one row per company however often it runs. Key idea: "A file on a laptop isn't a system. Data has to move by itself."

**Chapter 1, How any API works.** Every API call is three moves: request (address, method, key, what you want in JSON), response (a status code and the data in JSON), write back (pick out the fields you need and save them where the next step reads). Same in a Claude Code script, n8n's HTTP Request node and a Clay HTTP API column. Status codes: the first digit tells you whose problem it is. 2 worked; 4 your request is wrong, retrying won't help; 429 too many requests, wait 1, 2, 4, 8 seconds and retry, give up after five; 5 their side broke, treat like 429. Every loop needs a ceiling; test on five rows first.

**Chapter 2, Webhooks and duplicates.** Polling: you ask on a schedule (headcount monthly, job posts daily), fine when a delay doesn't matter. Webhook: the other tool tells you the moment something happens (a form fill, a reply), for when speed matters. How a webhook works: you give the other tool your URL once; when something happens it sends a request (method and URL, a JSON header, the body) straight away; your side replies 200 and saves the row. A webhook is just a URL that accepts a request; anyone with it can send to it, so keep it secret like a key. Webhooks can arrive twice: if the sender doesn't hear back, it sends again. Key idea: every row needs a key (domain for a company, work email for a person, submission ID for a form fill). Look it up, update it if it's there, add it if it's not.

**Live demo (in chapter 2).** Claude Code sends a made-up form fill (a submission ID, name, email and company) to a free webhook.site URL, and the request appears: the method (POST), a header saying it's JSON, and the body. A webhook is just a request sent to a URL. The Google Sheet build (receiver, test row, the list, run twice) is in the written lesson, not the video.

**Recap.** Every API is request, response, write back. Retry 429 and 5xx with growing waits; never loop without a ceiling. Every row needs a key: look it up, update or add.

## Written lesson (sections)

1. **How any API works:** the four parts of a request (method, endpoint, auth, body) with the Blitz company search as an example; the response; write back and "leave out fields that don't feed a rule, a person or a decision"; the four things to find in any docs plus pages, rate limit and cost; a prompt to have Claude read docs; three kinds of auth (API key, bearer token, OAuth); keys in `.env`, `.env` in `.gitignore`.
2. **JSON without fear:** objects, arrays (first item is 0), text, numbers, true/false, null means unknown (never 0); a practice response with four paths and answers; the same path in Python and n8n; mapping fields to columns, key first, "Updated at" last.
3. **The script from the data API lesson:** five parts (load the key, build the request, send and check the status, read the JSON, save or send on); pages by limit and offset or by cursor; a stop rule and your own ceiling.
4. **Limits, errors and retries:** every common status code and what to do; only 429 and 5xx are worth retrying; the retry prompt; MAX_ROWS and testing 5, then 25, then all; log credits per run.
5. **Webhooks:** polling vs webhook with examples; the URL is a secret; webhooks can arrive twice, so the receiver must cope.
6. **Keys:** the key for companies, people and form fills; look up, update or add; clean the key the same way every time.
7. **The live build, step by step:** the sheet, the receiver prompt (or `sheet-receiver.gs`), deploy settings (Web app, Execute as Me, Who has access Anyone), redeploying keeps the URL only with a new version, the test row, the full list, run twice, connect a form.
8. **Personal data basics:** five rules; not legal advice.

**Your task:** send your own list into a Google Sheet through a webhook, keyed on domain; run it twice and check there are no duplicate keys; connect one form or tool that can send a webhook; note the credits each run used.
