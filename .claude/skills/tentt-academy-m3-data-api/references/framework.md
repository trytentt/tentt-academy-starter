# Module 3 framework: data APIs, two searches, count, preview, pull

## What a data API is
A database you can ask questions. You ask for what you want as filters; it answers with a count or the matching rows; you save them where the next step reads.

### Ask, answer, save
| Move | What happens |
|---|---|
| Ask | What you want, as filters: country, size, industry, title |
| Answer | A count, or the matching rows: companies or people, with their fields |
| Save | A CSV, a sheet, a database, your CRM. Wherever the next step in your spec reads from |

## One data API, every system
| System | What the data API does |
|---|---|
| Outbound list building | The right accounts, and the buyer at each, on demand |
| Inbound enrichment | A lead comes in with an email; fill in the person and company before anyone replies |
| TAM mapping | Count and split the whole market before spending on outreach |
| Custom signals | Hiring, headcount growth, new leaders: triggers you define |
| CRM cleaning | Fill missing fields, catch job changes, drop people who left |

The same connection runs all five. Each gets built during the course.

## Custom signals
- A signal is a question you ask every week (or every day): a form of automated research.
- Each signal is one request to the data API, run on a schedule.
- Examples (Ledgerly): a Financial Controller job posted this week; a CFO who started in the last 90 days; headcount growth past a threshold you choose.
- Some signals are weak alone. Hiring by itself rarely means much.
- A signal you buy is the same one everyone else buys. One you build fits your offer.
- **The key idea:** "Tools sell you their lists and their signals. A data API lets you build your own."

## What you get from a data API
- **Companies:** size, industry, location, growth, domain, LinkedIn page, tech stack (coverage varies).
- **People:** title, seniority, when they started the role, verified work email, phone (depends on plan).
- **Signals:** job posts, headcount growth, new leaders.

## Two ways in
| Way | What it is | Use it for |
|---|---|---|
| Claude, through MCP | Ask in plain English; Claude calls the data API and shows the rows | Exploring the market, testing filters, one-off lists |
| The REST API | Your own code sends the request | The same pull every week, on a schedule |

Start in Claude. Move to a script once you're pulling the same list again. Web apps aren't taught: clicks can't be repeated, checked or handed over.

## Two searches
| Search | Answers | Typical filters |
|---|---|---|
| Company search | Which accounts | Headcount, HQ country, industry, keywords, growth; exclude customers' domains |
| People search | Who at each one | Job title, seniority, function, start date, has a work email |

The company's **domain or LinkedIn URL** links the two: it's what you pass from the company search to the people search.

### The waterfall
To find one buyer per company, search in tiers, best fit first. Tier 2 only fills companies where tier 1 found no one, and so on. Add titles that rule a person out (assistant, intern). Example (Ledgerly): CFO or Chief Financial Officer; then Head of Finance; then Financial Controller.

## Count, preview, pull
| Move | What you do |
|---|---|
| Count | How many match? Change the rules until the number makes sense |
| Preview | Pull 5 to 10 rows (or more) and check by hand that they really fit |
| Pull | Only now pull the full set, and save it straight away |

## What costs money
You pay for results, not questions.

| What you do | Blitz | GetLeads |
|---|---|---|
| Each company or person returned | 1 record | 1 credit |
| Counting how many match | Ask for 1 result: 1 record | Free |
| An email or phone that isn't found | Free | Free |

From their docs, December 2026. Prices aren't part of the module: point to each vendor's pricing page.

## The common mistake
**Pulling 5,000 rows to see what's there.** That's 5,000 credits or records to find out the filters were wrong.
**Instead:** count, change the rules, count again. Preview ten. Then pull.

## Limits and errors (only if asked)
- Blitz: requests per second per endpoint, rising with the plan; searches stop at 50,000 deep unless the plan says otherwise, so split bigger pulls.
- GetLeads: 100 requests a minute; 100 rows per Claude request, 5,000 per API page, 50,000 per export.
- Errors: 401 means the key is missing or wrong; 402 means out of records or credits; 429 means too many requests (wait, then retry); 503 means try again with a growing wait. Retrying a 400 or 422 won't help: fix the request.
- Full detail lives in each vendor's docs: docs.blitz-api.ai and getleads.io/docs.
