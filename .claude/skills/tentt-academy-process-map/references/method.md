# Process mapping method (Tentt Academy Module 2)

## Definition
A process map is a picture of how work moves: every step, who does it, and what happens next.

Process mapping is system design. You design the logic first; the tools just run it. Every shape on the map becomes logic in the system:

| On the map | In the system |
|---|---|
| Start and end | What sets the system off, and what counts as done |
| Step | An action the system or a person carries out |
| Decision | A rule: if the account fits, sequence it; if not, drop it |
| Lane | Which tool or person runs that part |
| Handoff | A trigger or an integration between two tools |

## The five building blocks
1. **Start and end:** where the process begins and stops. Write both first.
2. **Step:** one action, starting with a verb.
3. **Decision:** a yes or no question that splits the path.
4. **Lane:** one row per person or tool. Shows who does what.
5. **Handoff:** an arrow between lanes. Most breaks hide here.

## The key (fixed)
| Shape | Meaning |
|---|---|
| Box, thin black outline | A step |
| Box, blue outline | A new step, on the target map (in the first build) |
| Box, dashed grey outline | Later, not in the first build |
| Diamond | A decision (yes or no) |
| Blue arrow | A handoff between lanes |
| Blue circle with a letter | A break, lettered A to E |

Define the key before the first card, never change it halfway, and keep it in the same corner of every board.

## Two maps
- **Today:** what actually happens. Every step, even the messy ones. Breaks marked, not hidden. Checked by the people who do the work.
- **Target:** what should happen. The breaks fixed, new steps marked. It becomes the build spec.

## The six-step method
1. **Set the start and the end.** For example "contact picked" to "deal created".
2. **Get the facts.** Ask the people who do it (the SDR, not their manager; ask them to walk you through yesterday). Watch it once (one real lead, start to finish). Check the data (what the CRM and sequencer actually hold).
3. **List every step in order.** One card per action, verb first.
4. **Sort the steps into lanes.** One lane per person or tool.
5. **Add five details to each step.**
6. **Mark the breaks.** A letter for each kind of break.

## The five details for every step
1. **Trigger:** what starts it (a time, an event, a person)
2. **Owner:** who or what does it
3. **Tool:** where it happens
4. **Output:** what data it writes, and where
5. **Handoff:** what happens next, and who knows it's their turn

## The five kinds of break
| Letter | Break | What it looks like |
|---|---|---|
| A | Copy and paste | A person moves data between tools |
| B | Waiting | Work sits in a queue or an inbox |
| C | No owner | A handoff nobody is responsible for |
| D | Not written back | Data that never reaches the CRM |
| E | No reason | A step nobody can explain |

## The five checks
1. Start and end are written on the map
2. Every card starts with a verb
3. Every card sits in exactly one lane
4. Every handoff between lanes has an arrow
5. Someone who does the work has checked it

The last check matters most. If the person doing the work says "that's not how it works", believe them. Fix the map, not the person.

## Where the truth lives (for target maps)
Every record gets one home and one ID. Typical GTM records: company (often linked by website domain), contact (by email, linked to the company), touch (any email, call or reply, linked by campaign ID), deal (deal ID, linked to company and campaign). If two tools both own a record, neither does.

## Worked example: Ledgerly (made up for teaching)
Today, from "contact picked" to "deal created". Lanes: SDR, Database, Sequencer, AE, HubSpot.
1. Export contacts by job title (Database) · break E: why job title only?
2. Research each on LinkedIn (SDR) · break B: 5 to 10 minutes each
3. Paste into the sequencer (Sequencer) · break A
4. Reply lands in SDR's inbox (SDR)
5. SDR forwards good replies (AE) · break C: nobody owns it
6. Deal created, sometimes (HubSpot) · break D

Target (first build in blue): pull accounts on ICP rules (new) → enrich and check fit (new) → fit? (decision, new) → find and verify contacts (new) → add to the sequencer with a campaign ID (new) → SDR works the replies → route to the AE (later) → log with campaign ID (later).

The example is already filled in as the default `MAP` in `assets/process-map.html`.

## Mermaid export pattern
Most whiteboard and diagram tools can import Mermaid. Use one subgraph per lane, left to right:

```mermaid
flowchart LR
  subgraph L1[SDR]
    S2["02 Research each on LinkedIn (B)"]
  end
  subgraph L2[Database]
    S1["01 Export contacts by job title (E)"]
  end
  subgraph L3[Sequencer]
    S3["03 Paste into the sequencer (A)"]
  end
  S1 --> S2 --> S3
  classDef brk stroke:#1A5CFF,stroke-width:2px;
  classDef new stroke:#1A5CFF,stroke-width:2px;
  classDef later stroke:#A1A1AA,stroke-dasharray:5 4,color:#71717A;
  class S1,S2,S3 brk
```

Decisions use `D1{"Fit?"}` and labelled links `D1 -->|yes| S4`. Put break letters in brackets after the step text.
