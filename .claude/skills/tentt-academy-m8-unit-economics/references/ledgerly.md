# Ledgerly: unit economics (all numbers are examples)

Ledgerly sells spend-management software to finance teams at US and UK companies of 50 to 500 people. Team: two SDRs, three AEs, a sales lead. Stack from the tools lesson: Claude Code with a data API, an AI scoring step, n8n, MillionVerifier, one sequencer, Attio.

## Reverse funnel
- Goal $36,000 new annual revenue a month; deal size $12,000 a year: 3 deals
- Close rate 25%: 12 meetings held
- Show rate 80%: 15 booked
- Book rate 50%: 30 positive replies
- Positive reply rate 1%: 3,000 contacts a month
- At 2 contacts per account: 1,500 accounts a month. At 3 (decides, pushes for it, uses it): 1,000

## TAM check
7,700 fit accounts (tiers A 640 + B 7,060). Six months of rest: about 1,283 accounts a month. 1,500 doesn't fit; 1,000 does, so Ledgerly contacts three buyer roles.

## Capacity
3,000 contacts × 3 emails = 9,000 a month; ÷ 21 days = about 429 a day; at 30 per inbox per day: 15 inboxes; at 3 per domain: 5 domains.

## Monthly cost
- Fixed $540: Claude Code $100, data API plan $150, sequencer $100, 15 inboxes $45, 5 domains $5, CRM $120, n8n hosting $20
- Variable $67.50: 3,000 emails found at $0.02 ($60), 3,000 checks at $0.001 ($3), 1,000 accounts scored at $0.0045 ($4.50, from the LLM lesson)
- Hours $600: 10 hours at $60
- Total about $1,208

Cost per enriched record about $0.07 ($217.50 ÷ 3,000). Cost per lead about $40. Cost per meeting about $101. Cost per deal about $403. Build: 40 hours, $2,400.

## Payback and alternatives
3 deals add $3,000 revenue a month against $1,208 running: $1,792 left, so the build pays back in about 1.3 months.
SDR $6,000 a month, 3-month ramp, 10 meetings: $600 a meeting. Agency $300 a meeting ($3,600 for 12). Paid ads $4,000 for 10: $400 a meeting. Do nothing: 0 deals, $36,000 of new annual revenue a month not won.

## Month one (example results)
Emails landing. Positive reply rate 0.6% (plan 1%), book rate 55% (50%), show rate 80% (80%), close rate 25% (25%). Fix the positive reply rate: a new angle for one segment, tested on the next 1,000 contacts.
