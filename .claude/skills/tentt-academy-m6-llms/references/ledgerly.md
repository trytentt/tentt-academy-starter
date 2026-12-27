# Ledgerly: the AI fit score

Ledgerly is made up for teaching. Say so if asked. It sells spend-management software to finance teams at companies with 50 to 500 people. Team: two SDRs, three AEs and a sales lead; no ops or data person.

## Where they are
- They have a TAM list of 5,000 accounts (the figure is part of the example).
- Today an SDR opens each website and decides fit by gut feel. Nobody gets past the first few hundred.
- What they want: a fit score on every account, a reason a person can check, and a cost known before it runs.

## Their ICP rules (all must be true for "yes")
1. 50 to 500 employees
2. A finance team of 3 or more
3. Uses Xero or QuickBooks

If a rule can't be checked from the data, the answer is "unknown", not a guess.

## The score they want back
```
{"fit": "yes" | "no" | "unknown",
 "rule_failed": 1 | 2 | 3 | null,
 "evidence": "facts quoted from the data",
 "confidence": "high" | "medium" | "low"}
```
Example (Northwind Freight is made up): `{"fit": "yes", "rule_failed": null, "evidence": "140 staff, UK, hiring an accountant with Xero experience", "confidence": "high"}`

## Example labels (made up, for practice)
| Account | Data | Label | Rule failed |
|---|---|---|---|
| Northwind Freight | 140 staff, UK, job post asks for Xero experience, finance team of 4 | yes | none |
| Brightside Studio | 22 staff, design agency, uses QuickBooks | no | 1 |
| Harbour Health Group | 1,800 staff, uses NetSuite | no | 1 |
| Copperleaf Foods | 260 staff, finance team of 6, accounting software not stated | unknown | 3 |
| Tallis Robotics | 95 staff, uses Xero, finance team of 2 | no | 2 |

These show the mix to aim for: clear fits, clear misses and borderline rows.

## The cost (from the lesson, December 2026 prices)
One fit score: 1,500 tokens in, 150 out. For all 5,000 accounts: Haiku 5.5 about $1.13, Sonnet 5.6 $22.50, Opus 5.6 $45, Fable 5.2 $90. Their real number comes from the tokens used on the 50-row test.

## The demo in the video
20 Ledgerly-style accounts, labelled by hand first (about 8 clear fits, 8 clear misses, 4 borderline). Claude Code scores them with the classify prompt, fills in the model's label and reason, works out the agreement, lists the disagreements, then works out the cost per row and for 5,000 accounts.

## When the learner uses Ledgerly
They can practise on the example labels above and write their own extra rows. If they ask you to play Ledgerly's team, use only these facts; for anything not covered, say "Ledgerly's team doesn't know".
