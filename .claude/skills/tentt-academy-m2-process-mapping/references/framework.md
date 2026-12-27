# Module 2 framework: process maps, the spec, scoping

## Process map
**Definition:** a picture of how work moves and how data flows between systems and people: every step, who does it, and what happens next.

### The five shapes
| Shape | What it is |
|---|---|
| Start and end | Where the process begins and stops. Write both first |
| Step | One action, starting with a verb |
| Decision | A yes or no question that splits the path |
| Lane | One row per person or tool. Shows who or what does what |
| Handoff | An arrow from one lane to another. Can also show an integration. Most breaks hide here |

### The key
Define what each shape, colour and letter means before the first card. Never change it halfway (if you must, update every card). Keep it in the same corner of every board.

The course key: a step (thin outline); a new step on the target map (blue); later, not in the first build (dashed); a decision (diamond); a handoff (arrow between lanes); a break (a letter, A to E).

### Two maps
- **Today:** what actually happens. Every step, even the messy ones. Breaks marked. Checked by the people who do the work.
- **Target:** what should happen. Breaks fixed, new steps marked. The foundation of the spec.
You don't always need both; on a before-and-after (transformation) project you do.

### The six-step method
1. Set the start and the end
2. Get the facts (ask the people who do it, watch it once, check the data)
3. List every step in order (one action per card, verb first)
4. Sort the steps into lanes (one lane per person or tool)
5. Add the five details to each step
6. Mark the breaks

### The five details
Trigger (what starts it) · Owner (who or what does it) · Tool (where it happens) · Output (what data it writes, and where) · Handoff (what happens next, and who knows it's their turn)

### The five kinds of break
| Letter | Break | What it looks like |
|---|---|---|
| A | Copy and paste | A person moves data between tools |
| B | Waiting | Work sits in a queue or an inbox |
| C | No owner | A handoff nobody is responsible for |
| D | Not written back | Data that never reaches the CRM |
| E | No reason | A step nobody can explain |

### The step card
Up to four things: a number (the order, not the importance); a verb first; a sticky note with the five details; a letter if it breaks. Not every card needs all four.

### The five checks
1. Start and end are on the board
2. Every card starts with a verb
3. Every card sits in exactly one lane
4. Every handoff between lanes has an arrow
5. Someone else has reviewed it (ideally someone who does the work; the "four eyes" rule)

### From map to system
| On the map | In the system |
|---|---|
| Start and end | What sets the system off, and what counts as done |
| Step | An action the system or a person carries out |
| Decision | A rule: if the account fits, sequence it; if not, drop it |
| Lane | Which tool or person runs that part |
| Handoff | A trigger or an integration between two tools |

**Process mapping is system design.** Design the logic first; the tools just run it.

### Where the truth lives
Every record gets one home and one ID (for example company by website domain, contact by email, touch by campaign ID, deal by deal ID). **If two tools both own a record, neither does.**

## The spec
From spec-driven development: write the spec first, then build from it (you, a developer, or an AI coding agent like Claude Code).
- **Detailed enough to build from:** someone else, or an AI agent, could build from it alone without asking you.
- **Every decision written down:** problem, success, tools and where each is used, data, logic, the coding language if it's code, what happens when something breaks.
- **A guide, not a contract:** it changes as you build. Update it when the build changes. Version it and keep a change log.
- **A spec is different from a detailed plan.** Write a full one for complex projects or client deliverables, not for everything.

### The twelve sections
| # | Section | What it answers |
|---|---|---|
| 01 | Problem and goal | What's broken, and what the build should achieve |
| 02 | Success | The number that says it worked, and how it's measured |
| 03 | Scope | What's in the first build, and what isn't |
| 04 | Process | Every step from the target map, in order |
| 05 | Tools | Each tool, and exactly where it's used |
| 06 | Data | Records, fields and IDs, and where each lives |
| 07 | Triggers and integrations | What starts each step, and how the tools connect |
| 08 | Build approach | No-code or code; if code, the language, libraries and where it runs |
| 09 | Logic and prompts | The rules, scoring and AI prompts each step uses |
| 10 | Errors and ownership | What happens when a step fails, and who fixes it |
| 11 | Tracking | What counts as a result, and the IDs on every record |
| 12 | Testing and done when | How it's tested, and what must be true to ship |

Tools are named by kind (data provider, AI step, email verifier, sequencer) until they're chosen. If you don't know yet, write "to choose". Choosing tools comes later in the course.

## Scope it down
Fix the leak first; everything else waits. The order is always: spec, source, build, check, ship.

### Six scoping questions (from the video)
1. What starts this today, and how often?
2. Who does it now, and how long does it take?
3. What counts as a result?
4. Where does the data have to end up?
5. Who fixes it when it breaks?
6. What is out of scope for the first build?

The Build spec template has fifteen, grouped as: the work, the result, data and tools, running it, the edges. Question 13, "Who works from the output, and have they agreed to?", is the one Ledgerly skipped.

## The task
Start from the first build in your Module 1 audit. Set up your map, map today, map the target, write the spec. Done when: today's map passes the five checks; every break is marked; the target map shows the first build in blue; the spec covers all twelve sections; someone who does the work has checked it.
