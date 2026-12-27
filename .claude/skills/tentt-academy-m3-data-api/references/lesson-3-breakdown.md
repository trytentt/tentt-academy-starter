# Module 3 video: detailed breakdown

**Lesson:** Foundations, Module 3: Data API (video title: "Mastering Data APIs")
**Teacher:** David, who runs Tentt, a GTM engineering firm and consultancy.
**Length:** about 14 minutes, five chapters, with a live walkthrough in Claude at the end.

This is a breakdown, not a transcript. Paraphrase it; don't present it as David's exact words.

---

## The big idea in one paragraph

Every system in the course needs data to work on: accounts, people, emails, signals. Most teams still get it by hand, from a legacy tool, or by clicking filters and exporting a CSV. A data API is the better way: a database you can ask questions, in plain English through Claude or in code, which answers with rows you save wherever the next step needs them. One data API connection can run outbound list building, inbound enrichment, TAM mapping, custom signals and CRM cleaning. Every pull works the same way: two searches (companies, then people), three moves (count, preview, pull) and one budget (you pay for results).

## Key themes

1. **The data layer comes first.** David argues it's the layer everything else is built on.
2. **Ask, answer, save.** You ask with filters, it answers with a count or rows, you save them where the next step reads.
3. **One connection, every system.** Lists, inbound enrichment, TAM, signals and CRM cleaning all run on the same data API.
4. **Build your own signals.** A signal is a question you ask on a schedule. A signal you buy is the same one everyone else buys.
5. **Start in Claude, then code.** Claude through MCP to explore; the REST API once you pull the same list again or want it on a schedule. No web apps needed.
6. **Two tools, equals.** GetLeads and Blitz do much the same job; David uses both. Any other data API works with the same method.
7. **Count, preview, pull.** Check with human eyes before you scale.

## Key messages (the lines to remember)

- "Your spec says what the list needs. A data API is how you go and get it."
- A data API is "a database you can ask questions".
- "Tools sell you their lists and their signals. A data API lets you build your own."
- A signal is a question you ask every week (or every day): a form of automated research.
- "Count, preview, pull."
- The common mistake: pulling 5,000 rows just to see what's there.

---

## Chapter by chapter

### Why every system needs a data API (00:00)
- Every system in the course needs data: accounts, people, emails, signals.
- Most teams get it by hand, from a legacy system, or by clicking filters and exporting, sometimes straight into a sequencer.
- This module: what a data API is, why it's the foundation, the two David recommends, and a live list built in Claude.

### What you'll learn (00:54)
Four outcomes: explain what a data API is and what you can build on one; connect one to Claude; count, preview and pull accounts and find the right person at each; keep your usage under control. Five chapters: intro, why data APIs, the two recommended, how every pull works, live walkthrough.

### Ledgerly needs a list (01:41)
- Ledgerly (made up) sells spend-management software to finance teams.
- What they have: a spec for the first build, but contacts are still picked by job title by hand, and there's no way to pull a list when they need one.
- What the system needs: each company and its domain, the right person at each, saved where the next step can pick it up.
- The point: your spec says what the list needs; a data API is how you go and get it.

### What a data API is (02:30)
- In plain words: a database you can ask questions, in natural language.
- You ask with filters (for example, companies in the US or UK with 50 to 500 people). It answers with a count or the rows, with their fields. You save it: a CSV, a database, your CRM, wherever the next step reads from.
- Ask, answer, save (or route).

### One data API, five systems (03:26)
- **Outbound list building:** the right accounts and the buyer at each, whenever you need them.
- **Inbound enrichment:** someone fills in a form; the system finds the person, their email and their company, so qualification checks can run before anyone replies.
- **TAM mapping:** count and split your whole market before you spend money reaching out.
- **Custom signals:** covered more later in the course.
- **CRM cleaning:** fill missing fields, catch people who changed jobs.
- Same connection for all five, and each one gets built during the course.

### Custom signals: build your own (04:39)
- A signal is a question you ask every week or every day: automated research.
- Ledgerly examples: which accounts posted a Financial Controller job this week; which have a CFO who started in the last 90 days (new leaders often bring in new tools); which grew headcount past a threshold this year.
- David's caution: a hiring signal on its own is one of the weakest; it doesn't mean much in isolation.
- Each one is a single request, run on a schedule: your own signal engine. Combining signals with AI comes later in the course.
- The big idea: tools sell you their lists and their signals; a data API lets you build your own.

### Two ways in: Claude or code (06:07)
- **Claude through MCP:** ask in plain English, Claude calls the data API and shows the rows. For exploring the market and testing filters.
- **The REST API:** your own code sends the request, so you get the same result every week on a schedule.
- Advice: start in Claude. Once you're pulling the same list again, or testing a signal idea, move to the REST API.
- Web apps aren't needed; you can use them, but natural language through Claude is easier.

### Two data APIs I recommend: GetLeads and Blitz (07:15)
- Both used personally; they do pretty much the same job, and David uses both.
- Their own figures, December 2026: GetLeads says 137M+ companies and 542M+ contacts; Blitz says 550M profiles and 65M companies. These can change.
- Both work through Claude (MCP) or their API, and both have some form of free tier.
- Don't overthink it: pick one. Everything in the module works with either.

### Companies, people and signals (08:02)
- **Companies:** size, industry, location, growth, domain, LinkedIn page, tech stack.
- **People:** title, seniority, when they started the role, verified work emails and phone numbers depending on plan.
- **Signals:** job posts, headcount growth, new leaders. Be creative and you can build many more.
- Already on Clay, Apollo, Prospeo or another tool? Keep it. The method is the same.

### How every pull works (08:53)
- Two searches, three moves, one budget.
- Two searches: company search (which accounts) then people search (who at each). The company's domain or LinkedIn page links them.

### Count, preview, pull (09:27)
- **Count:** how many match? If the number doesn't make sense, change the rules and count again.
- **Preview:** look at 5, 10, even 100 by hand. Human eyes first; checking at scale with AI comes later in the course.
- **Pull:** only then pull the full set and process it.

### What it costs (10:11)
- Every company or person returned typically uses a record or credit.
- Vendors are changing fast; this is from their docs in December 2026.

### The most common mistake (10:36)
- Pulling 5,000 rows just to see what's there: 5,000 credits to find out the filters were wrong.
- Instead: count on a small set, check it by hand, run at scale only if it makes sense; if not, change the rules and count again.

### Live walkthrough: Ledgerly's list with Blitz (11:15)
- In the Claude app with Blitz connected: "Is Blitz connected?", then one combined prompt (count, preview ten, waterfall for the buyer at each), then "Export to CSV and download locally".
- Result: about 74,000 companies in Ledgerly's market, ten previewed, buyers found and checked by hand. Claude offered to run it at scale; David said not now.
- It took two or three minutes. Basic, but the foundation of more complex systems.
- See `ledgerly.md` for exactly what came back, including the bad rows.

### Recap (12:43)
- One data API runs your lists, enrichment, TAM, signals and CRM cleaning.
- Claude (or your chosen model) does the work and writes the scripts.
- To run on a schedule, host the code; that comes later.

### What you keep (13:16)
The Data API guide (setup for both tools, filters, limits, errors, links to the full API reference), the walkthrough prompts, the Ledgerly list from the walkthrough, and the starter script Claude Code wrote, cleaned up. Every system from here uses the data API you connect.
