# Build your first list: the playbook

Use this for "Build my first list". One step at a time; wait for each result before the next. Swap in the learner's own rules.

## Set up (once)
- A free account with a data API. Blitz: app.blitz-api.ai (the trial includes 1,000 records a month). GetLeads: app.getleads.io (1,000 credits). Their own figures, December 2026.
- Connect it to Claude Code as an MCP server, then run `/mcp` and sign in:
  ```
  claude mcp add --transport http blitz-api https://api.blitz-api.ai/mcp
  claude mcp add --transport http getleads https://app.getleads.io/api/mcp
  ```
- On claude.ai instead: Settings, Connectors, add a custom connector with the same URL, then sign in. On a Team or Enterprise plan an admin adds it first.
- For scripts only: put the API key in a `.env` file (`BLITZ_API_KEY=...` or `GETLEADS_API_KEY=glb_live_...`) and add `.env` to `.gitignore`. Never paste a key into a chat or a shared doc.
- Setup changes: the vendor's docs are the source. docs.blitz-api.ai and getleads.io/docs.

## The steps

### 1. Check the connection
```
Is Blitz connected? How many records do I have left?
```
(or "Is GetLeads connected? How many credits do I have left?")

### 2. Count
```
Using [Blitz / GetLeads] company search, how many companies are headquartered in [countries], have [size] employees, and are in [industries]? Just tell me the total.
```
On Blitz, ask for one result to get the count (`max_results` 1). On GetLeads the count is free. Industry names must match the tool's list exactly: if unsure, ask Claude to look up the closest match first. If the number looks wrong, change the rules and count again.

### 3. Preview ten
```
Pull 10 of those companies. Show me a table with name, domain, LinkedIn URL, headcount, industry and HQ country.
```
The learner checks each one by hand. Wrong fits mean the rules need changing, not more rows.

### 4. Find the buyer
Blitz has a waterfall search:
```
For each of those 10 companies, run a Blitz waterfall ICP search using its LinkedIn URL, with max_results set to 1 and this cascade:
Tier 1: [best-fit titles]
Tier 2: [next titles]
Tier 3: [fallback titles]
Exclude: assistant, intern
Show me a table with company, title, which tier matched, and their LinkedIn URL.
```
On GetLeads, use contact search with the companies' domains, the job titles and seniority, and one person per company:
```
Using GetLeads contact search, for these 10 domains find one person per company with the title [best-fit titles], or if none, [next titles]. Show company, title and LinkedIn URL.
```

### 5. Check the rows
Run "Check my list" on the result: false matches, fractional roles, wrong domains, no match.

### 6. Emails (optional)
```
For each person you found, find a verified work email from their LinkedIn URL. Skip anyone without one.
```
An email that isn't found costs nothing on either tool.

### 7. Save it
```
Export to CSV and download locally.
```
Or save to wherever the next step in their spec reads from.

### 8. Make it repeatable
```
Write a Python script that does the same thing through the [Blitz / GetLeads] REST API: count first, pull the companies, find the buyer at each, find the emails, and save the CSV. Read the API key from .env. Add a --limit option so I can test it on a few companies.
```
Before any full run: say how many records or credits it will use, and test with a small limit first.

## Using a different data API
Clay, Apollo, Prospeo and others work the same way: connect it to Claude, then count, preview, find the buyer, save. Only the filter names and the costs change. Check that tool's docs.
