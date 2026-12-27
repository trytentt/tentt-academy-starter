# Ledgerly (worked example)

Ledgerly is made up for teaching: spend-management software for finance teams at companies with 50 to 500 people.

In the data API lesson, Ledgerly pulled its first list with Blitz: 10 companies and the finance buyer at each, saved as `ledgerly-list.csv` (columns include Company, Domain, Company LinkedIn URL, Headcount Band, Industry, HQ Country, Buyer Title, Tier Matched, Notes). Some rows were flagged when previewed: a false match, a fractional CFO, and one company with the wrong domain.

In Module 5 that CSV moves into a Google Sheet:
- Tab `Accounts`, key = Domain (column A), then Company, Headcount, Industry, Updated at.
- The receiver is the Apps Script in `sheet-receiver.gs`, deployed as a web app; its URL is `SHEET_WEBHOOK_URL` in `.env`.
- First run: 10 rows added. Second run: still 10 rows, Updated at changed. Delete one by hand and run again: it comes back.
- Optional: a `Form fills` tab keyed on submission_id, fed by a form tool's webhook.

No data API calls happen in the build, so it uses no credits.
