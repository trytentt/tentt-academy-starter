# Module 1 video: detailed breakdown

**Lesson:** Foundations, Module 1: What GTM engineering is, and the build loop
**Teacher:** David, who runs Tentt, a GTM engineering firm and consultancy, and has built these systems for companies in many industries over the last three years.
**Length:** about 19 minutes, seven chapters.

This is a breakdown, not a transcript. Paraphrase it; don't present it as David's exact words.

---

## The big idea in one paragraph

Most companies grow pipeline by adding people: more SDRs, more hours, more activity. This module argues for the other way: build **systems that do the work**. A GTM system finds, reaches, converts and measures revenue, so growth stops depending on headcount. Every such system has the same six layers, and the weakest one caps the rest. You build and improve it with the same six-stage loop every time, and you judge it on outcomes (meetings, pipeline, cost per meeting), using activity to explain them. By the end of the module, the learner can **audit any GTM system** (what's in place, what's missing, what to build first) and has seen the full end-to-end system the course builds.

## Key themes

1. **Systems over headcount.** The old way is more people and more activity; the smart way is building systems. People still matter, but growth no longer depends on hiring.
2. **Build once, run every day.** A system is set up by one person, one time, and then does the work on every row, every day.
3. **Six layers in every system.** Data, Intelligence, Orchestration, Channels, System of record, Measurement. If a company doesn't have one, something is missing, and you'll learn to spot it.
4. **The weakest layer caps the rest.** Great copy can't fix a bad list. Fix the leak first, and know it can sit in any layer.
5. **A repeatable way to build.** Map, Spec, Source, Build, Ship, Measure, then go round again. Small iterations, not a six-month project.
6. **Judge on outcomes, explain with activity.** Meetings, pipeline and cost per meeting are the North Star; activity tells you why they moved.
7. **Audit, then build the full system.** The learner's first task is an audit of a real (or sample) system and a build order. The rest of the course fills the gaps.
8. **Consulting is part of the course.** The same audit lets you take a company from where it is today to where it wants to be, or advise it on how to get there.

## Key messages (the lines to remember)

- "Same output, a fraction of the hours. That gap is what you'll build."
- "You don't close the gap by working faster. You close it by building the system."
- Definition: building the systems that **find, reach, convert and measure revenue**, so pipeline grows through systems, **not just headcount**.
- "Not just": somebody still makes the cold call, takes the meeting, books it and closes the deal.
- A system produces three things: **meetings booked, pipeline created, cost per meeting**.
- "A CRM keeps the pipeline accurate. A GTM system also builds it." You need to do both: build pipeline and maintain the infrastructure that keeps it accurate.
- "The channel is the layer. The tool is just how you run it."
- "The weakest layer caps all the others." "Don't fix the shiny layer. Fix the leak first."
- "Volume is only as good as your data, your messaging, and whether you land in the inbox."
- "A system only counts once it runs on real accounts without you."
- "Outcomes are the North Star. Activity tells you why."
- "Fixing the leak is only the start."

---

## Chapter by chapter

### Opening (00:00)
- Most sales teams grow one way: hire more SDRs, throw more hours and activity at the problem. This module is about the other way, which David calls the smart way: systems that do the work.
- Module 1 needs no code and no paid tools.
- Promise: by the end you can **audit any GTM system** (what's in place, what's missing, what to build first) and you'll see the **full system built end to end across the course**.

### What you'll be able to do (00:52)
Five outcomes:
1. Define GTM engineering, and what a system does that people alone can't.
2. Name the six layers every revenue system has.
3. Walk through the six stages used to build anything.
4. **Audit a system**: what's in place, what's missing, what to build.
5. Explain why a system is judged on what each result costs, not only on how busy it is.

Number four matters most; the rest exists to make the audit possible.

### The seven chapters (01:31)
Intro; what GTM engineering is; how a system compares with the usual fixes; the model; the build loop; a worked example (Ledgerly); your turn. You can skip around, but newcomers should go in order because each part leans on the one before.

### Chapter 1 · Intro: one job, two ways (02:05)
- **By hand:** an SDR exports contacts by job title, researches each one (five to ten minutes each), copies them into the sequencer. About 40 prospects a day, on a good day.
- **By a system:** the list is filtered and enriched before anyone touches it, AI researches every row, contacts flow into the sequencer by themselves, every row, every day. The SDR just logs in and executes the outreach.
- Same output. One needs a person sat there all day; the other is set up by one person, one time.
- The gap between the two is what the course teaches you to build. You close it by building the system, not by working faster.

### Chapter 2 · What GTM engineering is (03:17)
- **Definition:** building the systems that find, reach, convert and measure revenue, so pipeline grows through systems, not just headcount.
- People still matter; David stresses that many people get this wrong. But growth stops depending on how many people you hire.
- **What a system produces:** meetings booked (the first thing any system must produce); pipeline created (meetings that become real deals in the CRM); cost per meeting (so you can compare one system, or one campaign, with another).
- **Activity** (emails sent, LinkedIn messages sent, calls made) is tracked and matters, but a system is judged on the three outcomes.
- **Why now, three changes:**
  1. Data comes through APIs. No more buying a static list once a year or paying a freelancer to build one; you pull contact, company and intent data row by row, often through one central data provider.
  2. AI makes research cheap. Researching, qualifying and writing a first line used to take an SDR about ten minutes a prospect; now it runs on every row, at scale.
  3. One person can build it. Tools like n8n, Clay and AI coding agents (Claude Code, Codex) do what used to need RevOps plus a development team and hundreds of hours.
- Put together: one person can run what used to take a department. That's where the value is.

### Chapter 3 · Systems vs the usual fixes (05:25)
- Before building a system, most companies try: **hiring more SDRs, tidying up the CRM, running more campaigns, connecting a few tools**. These don't have the impact they want on their own.
- A system doesn't replace them; it makes each go further. (GTM systems are now becoming the default.)
- Line to remember: **a CRM keeps the pipeline accurate; a GTM system also builds it.** David's view: you need to do both.

### Chapter 4 · The Full-Stack GTM Model (06:13)
- Every revenue system, whatever the company or tools, has six layers. Once you see them you can't unsee them. If a company doesn't have one, something is missing.
- The six layers as six questions:
  - **Data:** who should we target, and what do we know about them?
  - **Intelligence:** who is ready now, and what do we say?
  - **Orchestration:** what happens next, in what order, and why?
  - **Channels:** how do we reach them? Email, LinkedIn, phone, ads, organic content. The channel is the execution layer; each channel has its own tools (for email: Instantly, Smartlead, Email Bison, Lemlist; for LinkedIn: HeyReach). The tool is just how you run it.
  - **System of record:** where does every account and deal live? Usually the CRM. You can build something custom (for example on Supabase with your own front end), but David doesn't recommend it.
  - **Measurement:** what did it cost to get a meeting, and what did it produce? Did it produce a deal? If not, why?
- **The rule: the weakest layer caps all the others.** Great copy can't fix a bad list. If Data is weak, every later layer works on the wrong accounts: AI researches them, the sequencer emails them, the CRM fills up with them. Don't fix the shiny layer; fix the leak first.
- The leak can be in **any** layer: intelligence, orchestration, the system of record, or measurement. A measurement leak hurts most when you have to report results upwards.
- **Three things people get wrong:**
  1. "GTM engineering is just Clay." Clay is one tool sitting in two layers; the goal is a system covering all six.
  2. "You need to code." Most of Foundations needs no code. Code comes later, and AI models write most of it.
  3. "More volume means more pipeline." True only if targeting and messaging are dialled in and you land in the inbox. With bad data or bad messaging, domains get burned, replies drop, you end up on blacklists, and you reach wrong conclusions faster, for example deciding a market doesn't work when you were never targeting the right people with the right copy.

### Chapter 5 · The build loop (09:24)
- Every system is built the same way: **Map, Spec, Source, Build, Ship, Measure**, then round again with the next change. Each loop is an iteration or improvement on the existing system.
- Not one giant six-month project. In David's view, a system like this can be built end to end in a day.
- The stage to care about most is **Ship**: a system only counts once it runs on real accounts without you. Everything before is a draft.
- **Done when:**
  - **Map:** you can show how the motion works today, layer by layer, with everything connected.
  - **Spec:** inputs, outputs and the success number are written down; you know what you're trying to achieve, which tools are involved and how they work together. A more detailed version of the process map.
  - **Source:** you have the data, the systems, the logins and the API access you need.
  - **Build:** it works end to end on test data (fake data or a real test campaign), connected and integrated.
  - **Ship:** it runs on real accounts, with an owner and **a way to see when it breaks**. People miss this, especially with custom tooling: you need a way to spot errors.
  - **Measure:** you know what it cost per outcome, and what to change next.
- **How every system is judged:** outcomes are the North Star; activity tells you why. Nobody cares that you sent your 20,000th email; if those emails booked meetings, that number is very relevant. Track both. Outcomes show which list, which message and which platform work best, and the answer differs by who you sell to and what you sell.

### Chapter 6 · Worked example: Ledgerly (12:33)
- Ledgerly (made up) sells spend-management software to finance teams at companies with 50 to 500 people. It's used throughout Foundations.
- **Today's system map:**
  - Data: an SDR picks 2,000 contacts a month by job title only; about a third aren't a fit.
  - Intelligence: the SDR researches each by hand (five to ten minutes each, sometimes with an AI chat tool). It feels productive, but it's slow and doesn't scale (about 40 a day).
  - Orchestration: contacts copied into a legacy sequencer by hand. Nobody owns the step. No triggers, no routing.
  - Channels: one email sequence, sent from the main domain. That puts the whole company's email at risk.
  - System of record: replies logged in HubSpot when the SDR remembers. They're told to, but they forget, or do it late. For many deals nobody knows where they came from.
  - Measurement: meetings counted in a spreadsheet and sometimes uploaded to the CRM. No cost per meeting.
- Every lane has a problem, but they're not equal. **The biggest leak is Data**: a third of the list doesn't fit, so a third of the research is wasted and a third of the emails go to the wrong people, and the Friday spreadsheet counts it all. Better research, copy or sending can't fix a list of the wrong prospects.
- **First build:** a fit filter and an enrichment step before anything reaches the sequencer, then the layers it feeds.
- **Fixing the leak is only the start.** Ledgerly wants the full system end to end; imagine you've been hired to do it. You have today and the target, and the course builds each layer: a counted TAM built from rules and enriched before use (Modules 3 and 4), AI research and scoring on every row (Module 6), and so on. The audit lets you take a company from where it is to where it wants to be, or consult them on it.

### Chapter 7 · Your turn (15:58)
- **Task:** audit a GTM system layer by layer and plan the full build. Use your own company, a client's, an example company, or Ledgerly.
- **Rules:**
  1. Start with what happens today, then write the target. You don't need to be an expert on the target.
  2. Don't worry about tools yet. You're working out where the pain is and how to relieve it.
  3. (On the slides) Missing is an answer; plan the whole system but build the biggest leak first.
- The rest of the course fills the gaps. Come back to the audit as you learn; expect "eureka moments" that change it.
- **Let Claude help:** the System Audit prompt (works on Claude's free plan or any AI assistant) asks one question at a time about how the system works today, layer by layer, then gives a table and a build order. This skill does the same.
- **Done when:** all six layers marked in place, weak or missing; for every gap, what good looks like and how you'd build it; a build order for the full system, biggest leak first; saved where your team (or you) can find it.
- Put on your analytical brain: audit it as well as you can with what you understand today.

### Resources and what's next (18:03)
- Three PDFs: the Full-Stack GTM Model one-pager, the Build loop card (with "done when" for each stage), and the Ledgerly sample case. Plus the System Audit prompt and this Module 1 skill (ask questions, audit a system, plan the full build, check your audit, quiz yourself).
- **Next: Module 2, process mapping and scoping a build.** The audit is where Module 2 starts.
