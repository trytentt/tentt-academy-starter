# Module 5 quiz

Ask one at a time. Show the options as A, B, C. After each answer, say right or wrong and give the reason.

1. **What are the three moves in every API call?**
   A. Connect, download, upload · B. Request, response, write back · C. Login, search, export
   Answer: **B.** Request, response, write back, in a script, in n8n or in Clay.
   Go back to: how any API works.

2. **You get a 400 error. What do you do?**
   A. Retry with growing waits · B. Check your field names and formats; retrying won't help · C. Wait an hour
   Answer: **B.** A 4 means your request is wrong. Only 429 and 5xx are worth retrying.
   Go back to: limits, errors and retries.

3. **A field comes back as null. What goes in your sheet?**
   A. 0 · B. Leave it blank: null means unknown · C. Delete the row
   Answer: **B.** Unknown isn't zero. A company with unknown headcount isn't a company with no staff.
   Go back to: JSON without fear.

4. **Someone fills in your form and sales should hear about it straight away. Polling or a webhook?**
   A. Polling once a day · B. A webhook from the form tool · C. Neither
   Answer: **B.** Use a webhook when speed matters; polling is for jobs where a delay is fine.
   Go back to: webhooks.

5. **You run your flow twice and the sheet now has every company twice. What's missing?**
   A. A bigger sheet · B. A key: look it up, update if it's there, add if it's not · C. Retries
   Answer: **B.** Every row needs a key. For companies, the domain, cleaned the same way every time.
   Go back to: keys.

6. **Where should your webhook URL live?**
   A. In the script · B. In `.env`, like an API key · C. In a shared doc so the team can find it
   Answer: **B.** Anyone with the URL can write to your sheet.

7. **Your script loops over pages. What stops it spending a month of credits if there's a bug?**
   A. Nothing, bugs are rare · B. A ceiling (MAX_ROWS) and testing with 5 rows first · C. Running it at night
   Answer: **B.** Every loop gets a ceiling.
