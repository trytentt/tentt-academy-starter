# Module 8 framework

## The reverse funnel
Inputs: revenue goal per month (new annual revenue), deal size per year, close rate (meetings held to deals), show rate (booked to held), book rate (positive replies to booked), positive reply rate (per contact), contacts per account.

1. Deals = goal ÷ deal size
2. Meetings held = deals ÷ close rate
3. Meetings booked = meetings held ÷ show rate
4. Positive replies = meetings booked ÷ book rate
5. Contacts = positive replies ÷ positive reply rate
6. Accounts = contacts ÷ contacts per account

## Where rates come from
Own past campaigns, a client's CRM, or a benchmark with a name on it. Otherwise label it "example" and replace it after the first 1,000 contacts. One rate moving moves the whole plan.

## Does the TAM hold it?
Accounts the TAM holds per month = fit accounts (tiers A and B) ÷ months an account rests before it's contacted again.
If accounts needed > accounts it holds, change one of: more contacts per account, a higher positive reply rate (sharper angle per segment), a bigger deal size, a wider ICP (tier C, with care, expect lower rates), another channel on the same accounts. More sending never fixes a TAM that's too small. If the TAM is far too big, start with tier A.

## Capacity
1. Emails a month = contacts × emails per contact (sequence length)
2. Emails a day = emails a month ÷ sending days (about 21)
3. Inboxes = emails a day ÷ emails per inbox per day, rounded up
4. Domains = inboxes ÷ inboxes per domain, rounded up
Per-inbox volume: check the sequencer's and inbox provider's guidance. New inboxes need a few weeks of warm-up. Domain and inbox setup is covered in the Outbound track.

## Costs
- Fixed: tools paid monthly whatever is sent (subscription, data API plan, sequencer, inboxes, domains, CRM, hosting)
- Variable: grows with every row (emails found, emails checked, AI steps, extra credits)
- Hours: time to look after it, priced even if it's the learner's own

- Cost per enriched record = data and enrichment costs (data API plan + emails found + checks + AI) ÷ contacts
- Cost per lead = total ÷ positive replies
- Cost per meeting = total ÷ meetings held
- Cost per deal = total ÷ deals
- Build cost = build hours × hourly rate (one-off), plus inbox warm-up time

Key point: data and AI are usually the smallest part. Hours and fixed tools are most of it, so a system that runs by itself and rarely breaks is worth more than one that's cheap per row.

## Payback and alternatives
Payback (months) = build cost ÷ (new revenue per month from the system's deals − running cost per month). Use gross profit instead of revenue if the margin is known.
Compare cost per meeting with: hiring an SDR (salary all-in, ramp time), an appointment-setting agency (price per meeting), paid ads (stops when spend stops), buying a lead list (a file, not a system), doing nothing (no cost, no deals). Use real quotes. Compare the same quality of meeting. They're not either-or: the system can feed an SDR.

## Which number to fix first
1. Can the TAM hold the volume? Fix that first.
2. Are emails landing? Check bounces and spam placement before judging reply rates.
3. Which rate is furthest below plan? Fix only that one. Change one thing and give it enough volume to judge (for example 1,000 contacts or two weeks).
Then update the plan with real rates. After two or three months, real numbers replace every example.
