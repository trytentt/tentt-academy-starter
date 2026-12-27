# Build playbook: a webhook into a Google Sheet

One step at a time; wait for each result before the next.

1. **The sheet.** New Google Sheet. First tab `Accounts`. Row 1: Domain, Company, Headcount, Industry, Updated at (or their own fields, key in column A, Updated at last).
2. **The receiver.** Use `sheet-receiver.gs`, or have Claude write one:
   ```
   Write a Google Apps Script web app for my Google Sheet. It takes a POST with JSON
   like {"tab": "Accounts", "rows": [{"key": "...", "fields": [...]}]}. For each row,
   it looks for the key in column A, updates that row if it's there, adds a new row if
   it's not, and puts the time in the last column. It returns "ok".
   ```
3. **Deploy.** Extensions, Apps Script, paste, save. Deploy, New deployment, type Web app. Execute as: Me. Who has access: Anyone. Authorise. Copy the URL into `.env` as `SHEET_WEBHOOK_URL=`. The URL is now a key. To change the script later: Manage deployments, edit, New version (same URL). A new deployment makes a new URL.
4. **One test row.**
   ```
   Send one test row to SHEET_WEBHOOK_URL from .env and show me the request
   and the response.
   ```
   Check: "ok", one row, sending again still one row (Updated at changes). Delete it. Apps Script answers with a redirect: curl needs `-L`.
5. **The whole list.** Test with 5 rows first.
   ```
   Send every company in ledgerly-list.csv to the sheet through the webhook, keyed on
   domain (lower case, no www). Add retries for 429 and 5xx errors with growing waits,
   max five tries. Show me how many rows you sent.
   ```
6. **Run it twice.**
   ```
   Run it again and prove there are no duplicate domains in the sheet.
   ```
   Count unchanged, Updated at changed. Delete one row by hand and run again: it comes back.
7. **Connect a form (optional).** Webhooks or Integrations in the form tool's settings; paste the same URL. If it can't send the receiver's shape:
   ```
   Update the receiver so a POST with "tab": "Form fills" adds or updates a row on the
   Form fills tab, keyed on submission_id. Then send me one fake form fill to test it.
   ```

Checks before calling it done: no duplicate keys, the URL is only in `.env`, the sheet is shared with named people only, credits per run noted.
