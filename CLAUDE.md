# My GTM system

This project is where I build my go-to-market system, following the Tentt Academy Foundations track. Help me build it the way the course teaches: small, tested and safe to run again.

## How we build

Every build follows the loop: **Map, Spec, Source, Build, Ship, Measure.**
- Before writing code for a new flow, check there's a process map and a spec for it. If there isn't, say so and offer to write one first (use the Module 2 skills).
- Start from Claude Code and one data API. Add a tool only when a job needs it, and say why.
- Build one flow at a time. Get it working on real data before starting the next.

## The rules

**Keys**
- Keys and webhook URLs live in `.env`, and nowhere else. Read them from the environment. Never put one in code, a prompt, a log or a commit, and never print one.
- If `.env` is missing a key a script needs, stop and tell me which one.

**Data**
- Lists, exports and outputs go in `data/`. It's kept out of git.
- Store only the fields the flow needs. Share sheets with named people, never "anyone with the link".
- Only send made-up data to public test tools like webhook.site.

**Every script**
- Has a `MAX_ROWS` setting. Test on 5 rows, then 25, then the full run. Show me the results at each step.
- Counts before it pulls: count, preview a few, then pull.
- Retries only 429 and 5xx errors, with growing waits and at most five tries. Anything that still fails goes to a `failed.csv` in `data/`.
- Logs how many credits or tokens each run used.
- Prefer Python with the standard library, so there's nothing to install.

**Every row has a key**
- Company: the domain, lower case, without `www.` or `https://`. Person: the work email, lower case. Form fill: the submission ID.
- Use one shared "clean the key" function everywhere.
- When data arrives, look the key up: update the row if it's there, add it if it's not. Running a flow twice must never create duplicates, unless it's an activity log where each event is its own row.

**AI steps**
- JSON in, JSON out. Use the smallest model that passes the test.
- Label about 50 rows by hand, write the prompt, test it against the labels, and only then run it at volume.
- Work out the cost per row and per run before the full run.

## Ask me first

Before anything that:
- spends credits or tokens beyond a test run
- sends an email, a message or a sequence
- writes to a live CRM, sheet or tool that other people use
- deletes data

## Where to learn more

The lesson skills in `.claude/skills/` cover each Foundations lesson. When I want the video, the written lesson or a lesson's resources (guides, sheets, prompts, scripts), point me to the Tentt Academy community on Skool: https://www.skool.com/learn-gtme-5058
