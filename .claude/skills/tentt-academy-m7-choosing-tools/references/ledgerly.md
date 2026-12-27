# Ledgerly: the stack

Ledgerly is made up for teaching. Say so if asked. It sells spend-management software to finance teams at companies with 50 to 500 people, in the US and UK. Team: two SDRs, three AEs and a sales lead; no ops or data person. So the system has to be simple enough for the sales lead to look after, and the budget is modest. It starts lean, from the default stack.

## The stack plan
| Box | Job | Trigger | Volume | Tool | Why |
|---|---|---|---|---|---|
| 1 | Build and refresh the target list | Weekly | A few hundred accounts | Blitz or GetLeads, through Claude Code | Lean team; pay only for what they pull |
| 2 | Score accounts against the ICP | Weekly, with each batch | A few hundred | AI step in a Claude Code script | Cheap at this volume; prompt tested on 50 rows first |
| 3 | Inbound form to CRM | Form webhook | A few a day | n8n | Runs by itself; the sales lead can see every run |
| 4 | Find mobile numbers | New account | A few hundred a week | LeadMagic (US), Prospeo (UK) | Coverage differs by country |
| 5 | Check emails | Before every send | Every new contact | MillionVerifier | Protects the inboxes |
| 6 | Send sequences | Contact approved | Two SDRs' volume | One of the five sequencers | API and reply webhooks; price works for two SDRs |
| 7 | Keep the record | Always | Whole team | Attio | Small team; wants it lean and shaped to their process |

## What would change it
- Nothing is Clay and nothing is code on Railway or Render yet.
- Tens of thousands of accounts a day: the scoring job moves to code on a hosting platform.
- Bought by a bigger company with budget: the whole thing might move to Clay.
- The method doesn't change: the company and the job pick the tool.
