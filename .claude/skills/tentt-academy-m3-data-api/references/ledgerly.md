# Ledgerly: the walkthrough

Ledgerly is made up for teaching. Say so if asked. It sells spend-management software to finance teams at companies with 50 to 500 people. After the process mapping module it has a spec for its first build, but contacts are still picked by job title by hand, and there's no way to pull a list on demand.

## The rules used in the walkthrough
- HQ in the US or the UK
- 51 to 500 employees (Blitz size bands 51-200 and 201-500)
- Industry: Software Development, IT Services and IT Consulting, or Financial Services
- Buyer, as a waterfall: tier 1 CFO or Chief Financial Officer; tier 2 Head of Finance; tier 3 Financial Controller

These are starting filters. Ledgerly's full ICP rules come later in the course.

## What happened (Blitz, in the Claude app)
1. "Is Blitz connected?" Claude confirmed the connection.
2. One combined prompt: count, then ten companies, then a waterfall at each.
   - **Count:** 74,139 companies matched.
   - **Preview:** ten companies, with name, domain, LinkedIn URL, headcount, industry and country.
   - **Buyers:** 6 of the 10 had a match; 4 had no one in any tier.
3. Claude offered to run it at scale. David said not now.
4. "Export to CSV and download locally."

About 20 records used: 1 for the count, 10 for the companies, and 1 for each person found. It took two or three minutes.

## The bad rows (why you preview)
Of the six buyers found:
- **A false match:** an electrical engineer whose job title contained "CFO/CFA". The words matched; the role didn't.
- **A fractional CFO** with no start date. Possibly real, but check before you count it.
- **A wrong domain:** one "company" was a job-board page whose domain came back as a big tech company's. Not a real Ledgerly account.

So of six "buyers", three needed a human look. That's the case for count, preview, pull: you find this on ten rows, not five thousand.

## The list members get
The Ledgerly list (CSV) from the walkthrough: 10 companies with domain, company LinkedIn URL, headcount band, employees on LinkedIn, industry, country, buyer title, the tier that matched, the buyer's LinkedIn URL, and a Notes column flagging the bad rows. Names are removed.

## Next steps the walkthrough didn't film
- Verified work emails for each buyer (1 record per email found, nothing if not found).
- A script that does the same through the REST API: count first, pull the companies, run the waterfall, find the emails, save the CSV, with a limit option for testing. Members get it as the starter script.
