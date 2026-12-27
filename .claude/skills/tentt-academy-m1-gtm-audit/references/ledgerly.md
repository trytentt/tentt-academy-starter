# Ledgerly sample case

Ledgerly is made up for teaching. Say so if asked. It carries through every Foundations module.

- **What they sell:** spend-management software: cards, approvals and expense reporting in one place.
- **Who they sell to:** finance teams at companies with 50 to 500 people. The buyer is usually the head of finance or the CFO.
- **Team:** two SDRs, three account executives and a sales lead. No ops or data person.
- **Goal:** more qualified meetings each month, without hiring more SDRs.

## How outbound works today

| Layer | What happens today | Who | Time | The problem |
|---|---|---|---|---|
| Data | 2,000 contacts a month, picked by job title only | SDR | Monthly | About a third aren't a fit |
| Intelligence | Each prospect researched by hand, sometimes with an AI chat tool | SDR | 5 to 10 min each | About 40 a day. Doesn't scale |
| Orchestration | Contacts copied into a legacy sequencer by hand | Nobody owns this | Daily | No triggers, no routing |
| Channels | One email sequence, sent from the main domain | Sequencer | Always on | Puts the company's own email at risk |
| System of record | Replies logged in HubSpot | Whoever remembers | Ad hoc | Source unknown for many deals |
| Measurement | Meetings counted in a spreadsheet, sometimes uploaded to the CRM | Sales lead | Fridays | No cost per meeting |

## The leak
**Data.** A third of the list doesn't fit, so a third of the research is wasted, a third of the emails go to the wrong people, and the Friday spreadsheet counts all of it. Better research, copy or sending can't fix a list picked by job title alone.

**First thing to build:** a fit filter and an enrichment step, before anything reaches the sequencer. Module 2 scopes that build; the ICP, TAM and segmentation lesson writes the rules.

## Where Ledgerly is going: the full system

| Layer | Today | Status | Target | Built in |
|---|---|---|---|---|
| Data | Contacts picked by job title | Weak (the leak) | A counted TAM from rules, enriched before use | Modules 3 and 4 |
| Intelligence | Research by hand, about 40 a day | Weak | AI research and scoring on every row | Module 6 |
| Orchestration | Copied by hand, nobody owns it | Missing | Triggered flows that move data by themselves | Modules 5 and 7 |
| Channels | One sequence from the main domain | Weak | Separate sending setup, more than one channel | Outbound track |
| System of record | Replies logged when someone remembers | Weak | One home per record, every reply written back | Modules 2 and 5 |
| Measurement | Meetings counted on Fridays | Weak (counted by hand, no cost per meeting) | Cost per meeting, with activity to explain it | Module 8 |

Build order: Data first, because it caps everything after it. Then the layers it feeds.

## When the learner role-plays Ledgerly
If the learner uses Ledgerly for the "Map my system" interview, let them answer from this page. If they ask you to play Ledgerly's team, answer as the team would, using only these facts; for anything not covered, say "Ledgerly's team doesn't know" rather than inventing detail.
