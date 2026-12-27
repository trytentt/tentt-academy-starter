# Ledgerly: ICP and TAM

Ledgerly is made up for teaching. Say so if asked, and say the numbers are made up. It sells spend-management software to finance teams.

## What they had
A description: "Finance teams at companies with 50 to 500 people." Fine for a pitch deck; a system can't check it.

## Three tests
- **Who:** multi-entity companies with 50 to 500 people. The finance lead owns spend.
- **Has:** a finance team of 3 or more, on Xero or QuickBooks, spend across several cards and offices.
- **Reachable:** thousands of matching companies in company data, with finance titles listed.

## The ICP sentence
"We win with multi-entity companies of 50 to 500 people where the finance lead owns spend, that already have a finance team of 3+ on Xero or QuickBooks, and that we can find in company data."

## Rules
| Rule | Field | Where the data comes from |
|---|---|---|
| 50 to 500 people | Headcount | Data API company search |
| US or UK | Country | Data API company search, HQ country |
| More than one entity | Entity count | Company registry, or office locations |
| Finance team of 3+ | Finance headcount | Data API contact count, finance roles (checked per account) |
| On Xero or QuickBooks | Tech stack | Data API technologies, or job posts that name it |

A calculated guess: "Finance teams hiring for Xero skills are on Xero." Test on 50, write down the hit rate.

## Buyer roles
- Decides: CFO or Head of Finance (owns spend and the month-end numbers)
- Pushes for it: Financial Controller (chases receipts and card statements every month)
- Uses it: finance assistant, budget holders (do the matching by hand today)

## The count (made-up numbers)
- US and UK companies, 50 to 500 people: 48,000
- + on Xero or QuickBooks: 8,200
- − customers, deals, competitors: 7,700
- + grew 10%+ in a year (timing): 640

## Tiers (made-up numbers)
- A: 640 (fit plus a timing signal)
- B: 7,060 (fit, nothing happening yet)
- C: 14,100 (passes most rules, not all)

## Segments
| Segment | Why now | The angle |
|---|---|---|
| Hiring a Financial Controller | Month-end is slipping | "Before you hire, see where the hours actually go" |
| Just raised a round | The board wants spend reporting | "The spend report your board will ask for next" |
| Multi-entity on Xero | Consolidating by hand | "Close every entity's books from one place" |
