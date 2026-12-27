# Writing a spec (Foundations level)

Use this to help a learner write a spec for the first build from their Module 1 audit. Keep it generic: the twelve sections apply to any company and any tools. Don't design the solution for them in detail or recommend specific tools; capture their decisions, and write "to choose" where they haven't decided.

## Before you start
You need:
- The first build (from their Module 1 audit's build order).
- Their today and target maps, or at least the target steps. If they have neither, map first (or point them to the Process map skill).

## How to run it
- One section at a time, in order. Ask one or two short questions per section.
- Write down what they say, in plain language. Don't invent numbers, tools or fields. Unknowns go under "Open questions".
- Tools by kind until chosen: data provider, AI step, email verifier, sequencer, CRM.
- For section 04, go step by step through the target map: trigger, input → output, where it's written, what happens if it fails.
- At the end, run the test: could someone else, or an AI agent like Claude Code, build from this alone? List the questions they'd still have to ask.

## Questions per section
| # | Section | Ask |
|---|---|---|
| 01 | Problem and goal | What's broken today (which breaks on the today map)? What should this build achieve? |
| 02 | Success | What number says it worked? Where is it measured, and how often? Which activity numbers explain it? |
| 03 | Scope | What's in this first build? What's explicitly out (later)? |
| 04 | Process | For each target step: what triggers it, what goes in and comes out, where is it written, what happens if it fails? |
| 05 | Tools | Which kind of tool does each step need? Which are already in place? Who has access? |
| 06 | Data | Which records does the build touch? Where does each live, and what ID links it? Which fields does it read and write? |
| 07 | Triggers and integrations | What starts the build (schedule, event, person)? How does each tool connect (native integration, API, webhook, file)? Any limits (credits, rate limits)? |
| 08 | Build approach | No-code or code? If code: which language, where does it run, how is it scheduled? Where are credentials kept? Where does the build live? |
| 09 | Logic and prompts | Which rules does each step apply (filters, fit, scoring, dedupe)? For AI steps: what's the prompt, its version, and the output format? |
| 10 | Errors and ownership | Who owns it? What can fail at each step, what should happen, and who gets told? |
| 11 | Tracking | What counts as a result? Which IDs go on every record when it's made? Where are touches stored? |
| 12 | Testing and done when | What test data? What counts as a pass? What must be true to ship (real accounts, an owner, a way to see when it breaks)? |

## Output
Write the spec using this structure. If you can create files, save it as `spec-<build-name>-v1.md`.

```
# Build spec · <Company> · <Build name> · v1
Owner: <who fixes it when it breaks> · Date: <YYYY-MM-DD>

## Overview
One line per section, 01 to 12.

## 01 Problem and goal
## 02 Success
## 03 Scope
In: ...
Out (later): ...
## 04 Process
| Step | Trigger | In → out | Written to | If it fails |
## 05 Tools
| Tool (kind) | Steps | What for | Access and owner |
## 06 Data
| Record | Home | ID | Fields read and written | Who writes it |
## 07 Triggers and integrations
## 08 Build approach
## 09 Logic and prompts
## 10 Errors and ownership
## 11 Tracking
## 12 Testing and done when

## Open questions
## Change log
| Version | Date | What changed | Why |
| v1 | <date> | First version, before the build | |
```

Then remind them: the spec is a guide, not a contract. It will change as they build; when it does, update it and add a line to the change log.

## Checking a spec
Check against:
- All twelve sections present, with real content (not just headings)
- Every target step in section 04 has a trigger, input and output, where it's written, and what happens if it fails
- Every record has one home and one ID; no record owned by two tools
- A success number and a test with a pass mark
- An owner
- Scope says what's out
- Tools by kind or "to choose" where not decided, not guesses
- The build-alone test: list the questions someone would still have to ask

Say pass or fix for each, with one line of why, then the single most useful improvement.
