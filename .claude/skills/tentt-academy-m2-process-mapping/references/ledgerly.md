# Ledgerly: maps and spec

Ledgerly is made up for teaching. Say so if asked. It sells spend-management software to finance teams at companies with 50 to 500 people. Team: two SDRs, three AEs and a sales lead; no ops or data person. Module 1's audit found the biggest leak in Data: contacts picked by job title, about a third not a fit.

## The failed first fix
A table that filtered accounts on company size and enriched every contact. It worked in testing. Nobody used it: the output landed in a sheet nobody opened, SDRs kept exporting by job title, and it was switched off after six weeks. Nobody had mapped where the output had to go or who would work from it.

## Today map
Start: contact picked. End: deal created. Lanes: SDR, Database, Sequencer, AE, HubSpot.

| # | Step | Lane | Trigger | Owner | Tool | Output | Handoff | Break |
|---|---|---|---|---|---|---|---|---|
| 01 | Export contacts by job title | Database | Start of the month | SDR | Database | CSV of contacts, titles only | SDR researches them | E: why job title only? |
| 02 | Research each on LinkedIn | SDR | New CSV | SDR | LinkedIn | Notes, not saved | SDR pastes into sequencer | B: 5 to 10 min each |
| 03 | Paste into the sequencer | Sequencer | New CSV | SDR | Sequencer | Contacts, no fit data | None | A: copy and paste |
| 04 | Reply lands in SDR's inbox | SDR | Prospect replies | SDR | Email | Reply in inbox | SDR decides | |
| 05 | SDR forwards good replies | AE | Good reply | Nobody | Email | Forwarded email | AE, if they see it | C: no owner |
| 06 | Deal created, sometimes | HubSpot | AE remembers | AE | HubSpot | Deal, often no source | None | D: not written back |

## Target map
Start: accounts pulled. End: deal created. Lanes: SDR, Data, Sequencer, AE, HubSpot. Only fit contacts get sequenced.
1. Pull accounts on ICP rules (Data) · new
2. Enrich and check fit (Data) · new
3. Fit? (decision) · yes: continue
4. Find and verify contacts (Data) · new
5. Add to the sequence with a campaign ID (Sequencer) · new
6. SDR works the replies (SDR)
7. Route to the AE (AE) · later
8. Log with campaign ID (HubSpot) · later

## Where the truth lives
| Record | Home | ID | Who writes it |
|---|---|---|---|
| Company | HubSpot | Website domain | The enrichment step |
| Contact | HubSpot | Email, linked to the company | The enrichment step |
| Touch | Sequencer, copied to HubSpot | Campaign ID | The sequencer sync |
| Deal | HubSpot | Deal ID, linked to company and campaign | The AE |

## First build vs later
- **First build:** filter accounts on ICP rules; enrich and check fit; find and verify contacts; campaign ID on every contact.
- **Later:** AI-written first lines; routing replies to AEs; logging every touch in HubSpot; a cost-per-meeting dashboard.

## The spec (Fit filter · v1)
Tools are kinds, not brands. The figures are part of the made-up example.

| # | Section | Ledgerly |
|---|---|---|
| 01 | Problem and goal | About a third of sequenced contacts aren't a fit. Goal: only fit contacts reach the sequencer, each with a fit reason |
| 02 | Success | 90% of sequenced contacts fit, checked weekly on a 25-row sample. Also tracked: meetings per 1,000 contacts |
| 03 | Scope | In: pull, enrich, fit check, verify, add to sequence. Out: first lines, routing, logging every touch, dashboards |
| 04 | Process | Steps 01 to 04 of the target map |
| 05 | Tools | Data provider (01–03), LLM (02), email verifier (03), sequencer (04), HubSpot (all) |
| 06 | Data | Company by domain and contact by email, both in HubSpot; campaign ID and segment on every contact |
| 07 | Triggers and integrations | Every Monday 07:00; each step starts when the one before finishes; tools connected by API; HubSpot updated on domain or email, never duplicated |
| 08 | Build approach | Code written with Claude Code: one Python script, run on a schedule; API keys in environment variables, never in the code; kept in a private repository next to the spec |
| 09 | Logic and prompts | ICP rules (written in the ICP, TAM and segmentation lesson); fit prompt v1 returns fit (yes, no, unclear) and a one-line reason |
| 10 | Errors and ownership | Growth lead owns it and gets alerts. Retry 3 times, then log and alert. Fit unclear: flag for a person |
| 11 | Tracking | Result = meeting booked. Campaign ID and segment stamped at creation. Touches counted from HubSpot |
| 12 | Testing and done when | Step 02 tested on 50 known accounts (pass: 45 right). Done when 500 real accounts run through it and SDRs work only from its output |

### Process section (each step)
| Step | Tool | In → out | Written to | If it fails |
|---|---|---|---|---|
| 01 Pull accounts | Data provider | ICP rules → account list | CSV, then HubSpot | Under 200 accounts: alert owner |
| 02 Enrich, check fit | Data provider + AI | Domain → size, industry, fit reason | HubSpot company | Fit unclear: flag for a person |
| 03 Find contacts | Data provider + email verifier | Account + roles → verified emails | HubSpot | No valid email: skip contact |
| 04 Add to sequence | Sequencer | Contact + campaign ID → in sequence | Sequencer, synced to HubSpot | Error: retry once, then alert |

## When the learner uses Ledgerly
They can answer interview questions from this page. If they ask you to play Ledgerly's team, use only these facts; for anything not covered, say "Ledgerly's team doesn't know".
