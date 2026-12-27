# Module 1 framework: definitions, the six layers, the build loop

## The point
The same work can be done by hand or by a system. An SDR exporting contacts by job title, researching each one for 5 to 10 minutes and copying them into a sequencer gets through about 40 prospects a day. A system filters and enriches the list, runs AI research on every row, and moves contacts into the sequencer by itself, every row, every day.

Same output, a fraction of the hours. That gap is what the course teaches you to build.

## Definition
GTM engineering is **building the systems that find, reach, convert and measure revenue, so pipeline grows through systems, not just headcount.**

"Not just": people still take the calls and close the deals. Growth stops depending on how many people you hire.

## What a system produces
A system doesn't just send outreach. You build the machine that does the work, and judge it on what it produces:
- **Meetings booked**: the first thing any system has to produce.
- **Pipeline created**: meetings that turn into real deals in the CRM.
- **Cost per meeting**: what each result cost, so systems can be compared.

## Why now: three things changed
1. **Data comes through APIs.** Contact, company and intent data are pulled and combined row by row, not bought once as a static list.
2. **AI makes research cheap.** Research, qualifying and a first line used to take an SDR about 10 minutes a prospect. Now it runs on every row.
3. **One person can build it.** n8n, Clay and AI coding agents do what used to need a RevOps team plus developers.

## Systems vs the usual fixes
Most companies try these before building a system. A system doesn't replace them; it makes each go further.

| The usual fix | What it does | What a GTM system adds |
|---|---|---|
| Hire more SDRs | More conversations, more activity | Does the repetitive work, so each person goes further |
| Tidy up the CRM | Accurate records and reporting | Builds pipeline forward, not only records it |
| Run more campaigns | Inbound demand and experiments | Covers outbound and inbound on one shared data layer |
| Connect a few tools | Moves data between two apps | Designs the whole flow, and what it costs per result |

Key line: **A CRM keeps the pipeline accurate. A GTM system also builds it.**

## The Full-Stack GTM Model: six layers
Every revenue system has the same six layers, whatever the company and the tools. The course builds all six, end to end.

| # | Layer | The question it answers | What good looks like | Example tools (examples, not recommendations) |
|---|---|---|---|---|
| 01 | Data | Who should we target, and what do we know about them? | A list built from rules you can check, not job titles alone | Clay, Prospeo, Apify, Exa |
| 02 | Intelligence | Who is ready now, and what do we say? | Research, scoring and a reason to reach out, on every row | Claude, OpenAI, scoring |
| 03 | Orchestration | What happens next, in what order, and why? | Steps run on triggers, with an owner, not by copy and paste | n8n, Clay, code |
| 04 | Channels | How do we reach them? Email, LinkedIn, phone, ads, content | Each channel set up so it can scale safely | Email: Instantly, Smartlead, Email Bison, Lemlist. LinkedIn: HeyReach |
| 05 | System of record | Where does every account and deal live? | One home and one ID per record; every reply and deal written back | HubSpot, Attio, Salesforce, Supabase |
| 06 | Measurement | What did it cost, and what did it produce? | Cost per meeting and pipeline, with activity tracked to explain them | CRM reports, dashboards |

### Where each layer gets built in the course
| Layer | Module |
|---|---|
| Data | Modules 3 and 4 |
| Intelligence | Module 6 |
| Orchestration | Modules 5 and 7 |
| Channels | The Outbound track, later in the course |
| System of record | Modules 2 and 5 |
| Measurement | Module 8 |

Next is Module 2, process mapping and scoping a build. The audit is where it starts.

The channel is the layer; the tool is just how you run it. Tools change every year; the six questions don't.

### The rule: the weakest layer caps all the others
Great copy can't fix a bad list. If the Data layer is weak, every layer after it works on the wrong accounts: the AI researches the wrong people, the sequencer emails them, the CRM fills up with them. Don't fix the shiny layer. Fix the leak first.

### Three things people get wrong
- **"It's just Clay."** Clay is one tool, in two layers. A system covers all six.
- **"You need to code."** Most of Foundations is built without code. Code comes later, when it's the better tool, and Claude writes most of it.
- **"More volume means more pipeline."** Volume without good data and messaging burns domains and lowers replies. You get the wrong answer faster.

## The build loop
Every system is built the same way, in six stages, small and often. Then round again with the next small change.

| Stage | Done when |
|---|---|
| Map | You can show how the system works today, layer by layer |
| Spec | Inputs, outputs and the success number are written down |
| Source | You have the data and the logins the system needs |
| Build | It works end to end on test data |
| **Ship** | It runs on real accounts, with an owner and a way to see when it breaks |
| Measure | You know what it cost per outcome, and what to change next |

**Ship matters most.** A system only counts once it runs on real accounts without you. Everything before that is a draft.

## How systems are judged
**Outcomes are the North Star. Activity tells you why.**
- Activity (emails sent, contacts reached): track it. It shows the system is running and at what scale, and explains why outcomes moved. It is never the goal on its own. Nobody cares about ten million emails if nothing came of them; if they did produce meetings, that number is very relevant.
- Outcomes (meetings, pipeline, cost per meeting): tied to a real result, show which list or message works, and let you compare systems and tools.

## The Module 1 task
Audit a GTM system, layer by layer, and plan the full build. It can be your own, your company's, a client's, or Ledgerly's. Three rules:
1. Start with what happens today, then write the target.
2. Missing is an answer. Write "missing" or "nobody owns this".
3. Plan the whole system, but build the biggest leak first.

Done when:
- All six layers marked in place, weak or missing
- For each gap: what good looks like, and how to build it
- A build order for the full system, biggest leak first
- Saved where your team can find it

The audit is the plan for the whole course, and it works on any system: yours, a client's, a company you advise. Module 2 takes the first build and turns it into a process map and a spec.

## Resources that come with the module
- Full-Stack GTM Model one-pager (PDF)
- Build loop card (PDF)
- Ledgerly sample case (PDF)
- System Audit prompt (copy and paste)
- The Module 1 skill (this one)

## Recap
1. Outcomes are the North Star. Activity tells you why.
2. Six layers. The weakest one caps the rest.
3. Build small, ship fast, judge it on cost per outcome.
