# Audit playbook (Foundations level)

This is a Foundations audit. It stays generic and uses only what Module 1 teaches: the six layers, the weakest-layer rule, the build loop and how systems are judged. It works on any company and any tools. It is not a technical teardown. The detail of how to build each layer comes later in the course.

## 0. Scope
Ask, in one message:
- Whose system is this? (Own company, employer, client, or Ledgerly)
- What do they sell, and to whom?
- What's the goal? (For example: more qualified meetings without hiring more people)
- What results do they get today, if known? (Meetings booked, pipeline created, cost per meeting)
- Who does the work today?

Accept pasted notes, tool lists or screenshots instead of answers.

## How to ask about each layer
For every layer, find out:
1. **What happens today?** Not what should happen.
2. **Who or what does it?** A person, a tool, or nobody.
3. **Where does it break?** Slow, manual, wrong, or missing.

Then compare it with "what good looks like" and score it.

## The six layers

### 1. Data: who should we target, and what do we know about them?
- **Ask:** How is the list built? Who picks the contacts, and on what basis? Is anything added to the list (enrichment) before it's used? How many on the list are actually a fit?
- **Weak or missing signs:** contacts picked by job title only; a static list bought once; a large share of the list isn't a fit; nothing is checked or added before use.
- **What good looks like:** a list built from rules you can check, filtered and enriched before anyone touches it, with data pulled as you need it.
- **Built in:** Modules 3 and 4.

### 2. Intelligence: who is ready now, and what do we say?
- **Ask:** How is each prospect researched? How long does it take? How do they decide who to contact first, and what to say?
- **Weak or missing signs:** research by hand, prospect by prospect; a cap on how many can be done a day; no way of deciding who is ready now.
- **What good looks like:** research, qualifying and a reason to reach out on every row, done by AI, not by hand.
- **Built in:** Module 6.

### 3. Orchestration: what happens next, in what order, and why?
- **Ask:** How do contacts get from the list to the place they're contacted from? What triggers each step? Who owns the handoffs?
- **Weak or missing signs:** copy and paste between tools; nobody owns the step; no triggers; no routing.
- **What good looks like:** contacts flow from step to step by themselves, on triggers, with an owner and a way to see when something breaks.
- **Built in:** Modules 5 and 7.

### 4. Channels: how do we reach them?
- **Ask:** Which channels are used: email, LinkedIn, phone, ads, organic content? What runs each one? Is cold email sent from the company's main domain?
- **Weak or missing signs:** one channel, one sequence; cold email sent from the main domain (it puts the whole company's email at risk); more volume pushed through bad data or messaging (domains get burned, replies drop, and you can end up on blacklists).
- **What good looks like:** each channel set up so it can scale safely, with cold email kept separate from the company's own email. The channel is the layer; the tool is just how you run it.
- **Built in:** the Outbound track, later in the course.

### 5. System of record: where does every account and deal live?
- **Ask:** Where do accounts, contacts and deals live? How do replies and meetings get logged? Can they say where each deal came from?
- **Weak or missing signs:** logging depends on someone remembering; records spread across several places; nobody knows where many deals came from.
- **What good looks like:** one home for every account and deal (usually the CRM), with every reply and deal written back, so the source of each deal is known.
- **Built in:** Modules 2 and 5.

### 6. Measurement: what did it cost, and what did it produce?
- **Ask:** How are results counted, and how often? Do they know the cost per meeting? Did the meetings turn into deals, and if not, do they know why?
- **Weak or missing signs:** results counted by hand in a spreadsheet; no cost per meeting; only activity reported (emails sent, messages sent, calls made).
- **What good looks like:** meetings booked, pipeline created and cost per meeting tracked, with activity tracked alongside to explain why outcomes moved.
- **Built in:** Module 8.

## Checks across the whole system (from the build loop)
For anything that is automated, ask:
- Does it run on real accounts, or is it still a test? (Only shipped counts.)
- Does it have an owner?
- Is there a way to see when it breaks?

## Scoring
- **In place:** it happens reliably, has an owner, and matches "what good looks like".
- **Weak:** it happens, but by hand, unreliably, or only partly.
- **Missing:** it doesn't happen, or nobody owns it. Missing is an answer.
- **Unknown:** nobody could say. List it as a question to confirm.

## The biggest leak
The weakest layer caps all the others. Find the one that, if fixed, would make every layer after it better. Often it's Data (great copy can't fix a bad list), but the leak can sit in any layer. Say why in one or two sentences.

## The build order
Fixing the leak is only the start. Plan the full system, end to end:
1. The biggest leak first.
2. Then the layers it feeds.
3. Then everything else that's weak or missing, until all six layers work together.

Each step is built with the build loop: Map, Spec, Source, Build, Ship, Measure. Name the module that builds each step (see `course-map.md`).

## Staying at Foundations level
- Keep findings generic: what's happening, what good looks like, roughly how it gets built. Don't design the solution in detail.
- If the learner asks for detail Module 1 doesn't cover (for example a specific tool setup, technical sending settings, scoring models or numbers), give a short, general answer and say where the course covers it. Don't invent figures or benchmarks.
- Don't recommend tools. Tools are examples of how a layer can run, and choosing them comes later in the course.
