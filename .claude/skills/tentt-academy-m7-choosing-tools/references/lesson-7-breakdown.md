# Module 7 lesson: detailed breakdown

> Built from the recording (transcript, 6:44) and the written lesson.

**Lesson:** Foundations, Module 7: Choosing your tools
**Teacher:** David, who runs Tentt, a GTM engineering firm and consultancy.
**Format:** a short video (6:44, 14 slides, two chapters, no demo), with the bulk of the lesson written in Tentt Academy under it.

This is a breakdown, not a transcript. Paraphrase it; don't present it as David's exact words.

---

## The big idea in one paragraph

People like to say Clay is dead. It isn't: it has its place, like every tool. There's no best stack, only the right one for the company you're building for. Four things decide the tool: the company, its priority, its budget and the volume. From there, start from one of two stacks (Clay for an enterprise with budget; a Claude Code subscription and one data API for everyone else) and add a tool only when a job needs it. Then put a tool on every box of your target map, with one line on why.

## Key messages (the lines to remember)

- "There's no best tool. There's the right tool for the company."
- "If you're an enterprise and you have budget, just get Clay."
- "My default is a Claude Code subscription and one data API."
- "n8n is the most popular, so I'd just go with that."
- "Use whichever coding agent gets the job done."

## Video chapters
00:00 Clay isn't dead: there's no best stack · 00:27 What you'll learn · 00:53 What decides the tool · 01:27 Two starting points · 02:28 Workflows: n8n, Trigger.dev or code · 03:17 Sending: pick one sequencer · 03:51 CRM: HubSpot or Attio · 04:31 Enrichment and validation · 05:13 Coding agents · 05:54 The stack on one page · 06:24 What you keep

## Said on camera, beyond the slides
- Clay also covers campaign execution, and with a Claude Code subscription and a data API you can build custom and mimic much of what Clay gives you.
- Self-hosted n8n at high volume "gets more expensive, or it crashes".
- Sequencers: some are multichannel (lemlist). "Pick one, stick with it." David has used Email Bison, Smartlead, Instantly and lemlist; he only warmed up inboxes on PlusVibe.
- HubSpot "gets a lot of hate on the internet, but it does a lot", and gets more expensive as the team grows. Attio: "case by case".
- LeadMagic: great US mobile coverage "for a good price too". Prospeo for Europe is "subject to change, as I record this video in December 2026". There are other tools, discussed in the class.
- Coding agents: Codex, Antigravity or anything else. "Pick one and stick with it"; switching to whoever's winning is "a waste of energy".
- The stack on one page is "an example stack"; custom code comes in when you build something like a signal engine.

## Video, slide by slide

### Intro
1. **Title.** "Choosing your tools." Clay isn't dead; there's no best stack.
2. **Outcomes.** What decides the tool; a default stack and when Clay is better; a tool for each job.
3. **It depends on four things.** The company (startup or enterprise), the priority (speed, control, one place), the budget, the volume (how many rows, how often).
4. **Key idea.** There's no best tool. There's the right tool for the company.

### Chapter 1: Where to start
5. Divider.
6. **Two starting points.** Enterprise with budget: just get Clay (data, signals and workflows in one place; other tools alongside are fine). Everyone else: Claude Code and one data API (GetLeads, Blitz or another); build exactly what the job needs.

### Chapter 2: Tools for each job
7. Divider.
8. **Workflows.** Recurring or event-triggered: n8n or Trigger.dev, both self-hostable, as good as each other; n8n is the most popular. High volume or custom logic, past a self-hosted n8n's limits: code on Railway or Render, which Claude Code can build and ship.
9. **Sending.** Instantly, lemlist, Email Bison, PlusVibe, Smartlead. All good, each with its own benefits.
10. **CRM.** It depends where you're working. HubSpot: very good, full marketing suite, expensive. Attio: just a CRM, leaner, more customisable, fewer features; the better fit for most teams.
11. **Enrichment and validation.** LeadMagic: US mobiles, weaker in Europe. Prospeo: mobiles across Europe. MillionVerifier: checks emails are real. Examples, not the full list.
12. **Coding agents.** Whichever gets the job done. David uses a mix of Claude and DeepSeek; Codex is fine. They compete every day.

### Wrap up
13. **The stack on one page.** Default and when it changes, per job.
14. **Resources.** The tool list (kept up to date), and the task: put a tool on every box of your target map.

## The written lesson (Tentt Academy), section by section

1. **What decides the tool.** The four things, plus two close-call questions: who looks after it, and will you see when it breaks.
2. **Two starting points.** Clay for an enterprise with budget; Claude Code and a data API for everyone else, and what that pair covers. Not sure: start lean.
3. **Workflows.** n8n or Trigger.dev for recurring and event-triggered flows; the signs you've outgrown a self-hosted n8n; moving to code on Railway or Render with a Claude Code prompt.
4. **Sending.** The five sequencers as equals; check for an API, reply webhooks, CRM connection and price at your volume.
5. **CRM.** Build on what the company has. HubSpot vs Attio. Check the API and change notifications.
6. **Enrichment and validation.** By country. Test on 50 of your own accounts; validate every email; waterfalls.
7. **Coding agents.** Preference; a clear spec and small steps matter more.
8. **Put a tool on every box.** Job, trigger, volume, who looks after it, tool, why. Ledgerly worked example. A prompt for Claude's first pass.

## Resources
- Tool list (PDF): David's picks by job, two pages.
- Stack prompts: pick a tool for every box, test enrichment coverage, move a job from n8n to code, ship a script to Railway or Render.
- Stack plan (CSV): the columns, with Ledgerly filled in.
- This lesson skill.

## Your task
Put a tool on every box of your target map, using the stack plan sheet. Start from the default stack and only add a tool when a job needs it. Done is a sheet where every box has a tool and a reason you could defend to a client.
