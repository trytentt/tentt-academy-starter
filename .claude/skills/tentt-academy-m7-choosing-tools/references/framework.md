# Module 7 framework

## The key idea
There's no best tool. There's the right tool for the company.

"People like to say Clay is dead. It isn't. It has its place."

## The four things that decide the tool
1. **The company.** A ten-person startup or an enterprise. A company you work inside, or a client you build for.
2. **The priority.** Speed (live this week), control (their own code and data), or everything in one place.
3. **The budget.** What they'll keep paying for, not just this month.
4. **The volume.** How many rows, and how often. Volume decides whether no-code is enough or you need code.

Two questions that settle close calls (written lesson):
- **Who looks after it?** Pick what the people running it can understand.
- **Will you see when it breaks?** Pick tools that log runs and tell you when something fails.

## Two starting points
- **Enterprise, with budget: just get Clay.** Data, signals and workflows in one place. Other tools alongside it are fine; it depends on the use case and the company.
- **Everyone else, David's default: a Claude Code subscription and one data API** (GetLeads, Blitz or any other on the market). With those two you can build and refresh lists, enrich inbound leads, map a TAM, score accounts with an AI step and write the scripts that move data. You build exactly what the job needs.
- **Not sure: start lean.** It's easier to move a working system into Clay later than to untangle one you've outgrown.

## David's picks by job (as of December 2026; he says they may change)

### Data
- GetLeads and Blitz: equals. "They do much the same job, and I use both." Any other data API works the same way.
- Clay: all in one, for an enterprise with budget.

### Workflows (recurring, or triggered by an event)
- n8n and Trigger.dev: equals, both can be self-hosted. n8n is the most popular, so start there.

### Hosting your code (high volume, custom logic)
- When a self-hosted n8n hits its limits: runs that take hours or time out, a workflow nobody can follow, logic that's hard to draw as nodes.
- Railway and Render: equals. Claude Code can write the code and ship it.

### Sending
- Instantly, lemlist, Email Bison, PlusVibe, Smartlead: equals. "Each one has its own benefits." Some are multichannel (lemlist). "Pick one, stick with it."
- Check: an API to push leads in, webhooks for replies, how it connects to the CRM, the price at your volume. If the company already uses one that passes, build on it.

### CRM
- It depends where you're working. If the company has one, build on it.
- HubSpot: a very, very good CRM and a full marketing suite. Lots of features. Expensive, and more so as the team grows.
- Attio: just a CRM. Leaner, more customisable, fewer features. The better fit for most teams.
- Check: can your system read and write to it through an API, and can it tell your system when something changes?

### Enrichment and validation (pick by country)
- LeadMagic: great coverage for mobile numbers in the US, not so good in Europe.
- Prospeo: great for mobile numbers across Europe.
- MillionVerifier: checks an email is real before you send to it.
- Rules: test on 50 of your own accounts before you commit; validate every email before it goes into a sequence. A waterfall tries the next provider only on the rows the first one missed.

### Coding agents
- Whichever gets the job done. David uses a mix of Claude and DeepSeek right now; Codex, Antigravity or anything else is fine. They compete every day. Pick one and stick with it; don't switch to whoever's winning.
- What matters more: a clear spec, small steps, a test on real data before anything runs at volume.

### Testing
- webhook.site: a free URL that shows everything sent to it. Only send made-up data: it shows the sender's IP address.

## Put a tool on every box
For each box on the target map: the job, the trigger (schedule or event), the volume, who looks after it, the tool, one line on why. The stack plan sheet has these columns.
