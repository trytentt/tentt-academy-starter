# Module 2 video: detailed breakdown

**Lesson:** Foundations, Module 2: Process mapping and scoping a build (video title: "AI Process Mapping with Claude Code")
**Teacher:** David, who runs Tentt, a GTM engineering firm and consultancy.
**Length:** about 24 minutes, eight chapters, with a Claude Code demo in the middle.

This is a breakdown, not a transcript. Paraphrase it; don't present it as David's exact words.

---

## The big idea in one paragraph

Module 1 ended with an audit and a build order. Module 2 is the step most people skip: working out exactly how the first build should work before building it. You do that with a process map (a picture of how work and data move between people and systems) and a spec (the detailed guide someone, or an AI agent, builds from). Process mapping is system design: design the logic first, and the tools just run it. You map how things work today, mark where they break, design the target, write the spec, then scope the first build down to something you can ship.

## Key themes

1. **Map before you build.** Ledgerly's first fix worked in testing but nobody used it, because nobody mapped where the output had to go or who would work from it.
2. **Process mapping is system design.** Every shape on the map becomes logic in the system. Get the logic right on the board and the build is mostly typing it in, clicking buttons or prompting AI.
3. **Simple, readable maps.** Five shapes, one key, the same in any tool. No special software or notation.
4. **Today, then target.** On a transformation project you map twice: how it works now (messy steps and breaks included), and how it should work.
5. **Any tool, including AI.** Pen and paper, a whiteboard or diagram tool, or Claude and Claude Code, which can draw the map for you from a dictated description.
6. **The spec comes from spec-driven development.** Write the spec first, then build from it. Detailed enough that someone else, or an AI agent, could build from it alone.
7. **Living documentation.** The map and the spec change as you build. That's normal. Keep them current and they become the system's documentation.
8. **Scope it down.** Fix the leak first; everything else waits.

## Key messages (the lines to remember)

- "The build worked. It just didn't connect to anything." Map it first.
- A process map is a picture of how work moves and how data flows between systems and people: every step, who does it, and what happens next.
- "Watch the handoffs." That's where the issues between systems and people show up.
- "Process mapping is system design. Design the logic first, and the tools just run it."
- "If two tools both own a record, neither does."
- A spec is "a guide, not a contract". It will change as you build, and that's okay.
- "A specification is different from a detailed plan."
- "Fix the leak. Everything else waits."

---

## Chapter by chapter

### Opening (00:00)
- Last module: you audited a GTM system (what's in place, what's missing, the biggest leak) and planned the full build.
- This module: working out exactly how the first build should work before you build it. It's system design.
- You need your Module 1 audit. No specific tool: pen and paper works, and so does your AI agent (Claude, GPT), which can build the maps for you.

### What you'll be able to do (00:43)
Explain what a process map is and read one; map a real process in six steps and spot where it breaks; build the map in any tool; turn a target map into a full build spec; cut the first build down to something you can ship in a week. Eight chapters; go in order if you're new.

### Chapter 1 · Intro: Ledgerly's first fix (01:21)
- Ledgerly (made up for teaching) had a data leak in Module 1. It built a fix: a table that filtered accounts on company size and enriched every contact. It ran perfectly in testing.
- Nobody used it. The output landed in a sheet nobody opened, the SDRs kept exporting contacts by job title, and after six weeks it was switched off.
- The build worked; it just didn't connect to anything. There was no enablement: nobody understood how or why to use it, because nobody had mapped where the output had to go or who would work from it. Map it first.

### Chapter 2 · What process mapping is (02:23)
- **Definition:** a picture of how work moves and how data flows between systems and people. Every step, who does it, and what happens next. No special software or fancy notation; a picture anyone can read.
- **Five core shapes** (others exist, but these are the ones you'll use), the same in any tool:
  - Start and end: where the process begins and stops.
  - Step: one action, starting with a verb.
  - Decision: a yes or no question that splits the path.
  - Lane: one row per person or tool, so you can see who or what does what.
  - Handoff: an arrow from one lane to another; it can also show an integration.
- Watch the handoffs: that's where you highlight the issues between systems and within the process.
- **Define a key** before you draw: what each shape, colour and letter means. Use the course's key or your own. Three rules: define it before your first card; never change it halfway (if you must, update every card); keep it in the same corner of every board, so any stakeholder can read it without asking.
- **Two maps.** You won't always draw twice, but on a transformation (before and after) project you will: you need to understand how the GTM system, CRM and outreach work today, and how you'll deliver the change. It helps you plan the implementation and gives stakeholders clarity.
  - Map 1, today: what actually happens, every step, even the messy ones, breaks marked, checked by the people who do the work.
  - Map 2, target: what should happen, breaks fixed, new steps marked. It becomes the foundation of the build spec.

### Chapter 3 · Why it matters (05:38)
- Three things a map gives you: the whole picture (often the first time anyone sees the process visualised); the real leak (breaks hide in handoffs between people and tools, and you only see them once they're drawn); and the right build (the target map is the foundation of the spec; Ledgerly skipped this and built for a process that didn't exist).
- **Process mapping is system design.** Design the logic first; the tools just run it. With AI, more and more of the work moves to designing thorough prompts and specs, and handing execution to agents. You can't do that reliably without being able to design a system and write a deep spec.
- **Every shape becomes logic:** start and end = what sets the system off and what counts as done; step = an action a system or person carries out; decision = a rule (if the account fits, sequence it; if not, drop it); lane = the tool or person that runs that part; handoff = a trigger or integration between two tools.
- **The map is living documentation.** It will change as you build; keep it current rather than writing documentation afterwards. Clients get a system they can understand and run without you; peers can review or pick up your work; your team, new hires and future you can learn from it.
- The build loop from Module 1 (Map, Spec, Source, Build, Ship, Measure): this module covers the first two stages, and everything after depends on them.

### Chapter 4 · How it works (08:45)
The six-step method, the same every time:
1. Define the start and the end.
2. Get the facts: usually qualitative (interview people, ask questions, watch them work, take notes).
3. List every step in order.
4. Sort the steps into lanes.
5. Add the five details to each step (trigger, owner, tool, output, handoff).
6. Mark the breaks.
Steps 3 to 5 can be dictated.

### Chapter 5 · Build it yourself (09:30)
- Use any tool; the map matters more than the tool. Claude or Claude Code, a whiteboard tool, a diagram tool, or pen and paper.
- **Demo (10:06):** the Process map skill in Claude Code. David pastes a breakdown of a process (you could also dictate it; the skill can interview you). In about 20 to 30 seconds it draws a swimlane map, a table of the steps, and the target map. His advice: generate the map in Claude, use voice or dictation to make edits fast, then move it into your mapping tool. Ask Claude to "export this map for Miro" (or FigJam, Lucidchart) and it gives Mermaid code to paste in.
- **Prep work if you're drawing it yourself (13:01):** two frames (today and target); lanes set up first; one step card made once and copied; the key in the top-left corner, made once and reused.
- **The step card** can have four things: a number (the order, not the importance), a verb first ("paste contacts", not "contacts"), a sticky note with the five details, and a letter if it breaks. You don't need all of them on every card; use them when you need them.
- **Ledgerly's today map (14:22):** export contacts by job title, research each on LinkedIn, paste into the sequencer, reply lands in the SDR's inbox, SDR forwards good replies, deal created (sometimes).
- **Five checks before you show anyone:** start and end on the board; every card starts with a verb; every card in exactly one lane; every handoff between lanes has an arrow; someone else reviews it (David likes the "four eyes" rule: two people look at every deliverable).

### Chapter 6 · The target map and the spec (15:17)
- **Where the truth lives:** every record gets one home and one ID. For Ledgerly's target: company in HubSpot, linked by website domain; contact in HubSpot, linked by email to the company; touch (any email, call or reply) in the sequencer, copied to HubSpot with a campaign ID; deal in HubSpot with a deal ID linked to the company and campaign. This is how you get true attribution across tools.
- **The rule:** if two tools both own a record, neither does. No owner means no source of truth, which creates confusion.
- **Ledgerly's target map:** only fit contacts get sequenced. Accounts pulled on ICP rules, enriched, checked for fit, contacts found and verified, added to the sequencer with a campaign ID, and the SDR works the replies. Blue steps are new; dashed steps (routing to the AE, logging with the campaign ID) come later.
- **The spec (16:44).** The idea comes from spec-driven development: write the spec first, then build from it (you, a developer, or an AI coding agent like Claude Code). The same applies to GTM engineering work, from whole systems down to single campaigns (campaign specs come later, in the outbound modules).
  - Detailed enough to build from: the goal is that anyone, especially an AI agent, can build from the spec alone, without asking you. With complex systems that's sometimes wishful thinking, but it's the aim.
  - Every decision written down: the problem, what success looks like, each tool and where it's used, the data, the logic, even the coding language if you're writing code, and what happens when something breaks.
  - A guide, not a contract: it will change as you build. When the build changes, the spec changes too. It's documentation you can hand to someone else, a client or a stakeholder.
- **Twelve areas of a full spec:** problem and goal, success, scope, process, tools, data, triggers and integrations, build approach, logic and prompts, errors and ownership, tracking, testing and done when.
- **It's deliberately thorough.** It may seem like overkill, and that's on purpose: it builds good habits and systematic thinking. You won't write a full spec for everything (a simple campaign can just be dictated to Claude). Write one for complex projects, or deliverables for yourself or a client. A spec is different from a detailed plan.
- **Ledgerly's spec:** the top is one line per section; then each step: the tool, the data in and out, where it's written, and what happens if it fails. The tool column names kinds of tool (data provider, AI step, email verifier, sequencer), not brands. If you don't know the tool yet, write "to choose". The last column, what happens when a step fails, is error handling: backups or standard processes so the system keeps running without you, or alerts you if it has to stop.
- It will change as you build; don't panic. Even after many builds, you'll find better ways as you go.

### Chapter 7 · Scope it down (21:57)
- Ledgerly's first build fixes the leak; everything else waits. In the first build: filter accounts on ICP rules, enrich and check fit, find and verify contacts, a campaign ID on every contact. Later: AI-written first lines, routing replies to AEs, logging every touch in HubSpot, a cost-per-meeting dashboard (covered in later modules).
- An example week: spec (signed off or reviewed by whoever owns it), source, build, check, ship. Your days will differ but the order won't; it could even be done in a day. Think of it as steps, not days.
- Six questions to ask before you agree to build anything, for your own company or a client: What starts this today, and how often? Who does it now, and how long does it take? What counts as a result? Where does the data have to end up? Who fixes it when it breaks? What is out of scope for the first build?

### Chapter 8 · Your turn (23:27)
- Four steps: set up your map, map today, map the target, write the spec.
- Let Claude interview you first with the Process Map prompt, or use the Process map skill.
- Resources: process map template, build spec template, Ledgerly's map and spec, the Process map skill, the Process Map prompt, and this Module 2 skill (ask questions about anything in the module).

### Up next (24:13)
Your spec has an input called "ICP rules". The ICP, TAM and segmentation lesson is where you write them: your ideal customer, your total addressable market, and how to segment it.
