# Scoring playbook

Three modes run from this file: Score my accounts, Cost an AI step, and Check my prompt or results. Definitions and prices are in `framework.md`.

## Score my accounts (label, prompt, test, then scale)

One step at a time. Capture their decisions; don't make them for them.

### Step 0: the rules
Ask for their ICP rules. Each rule must be something a model can check from data: "50 to 500 employees" works, "a good culture fit" doesn't. Rewrite vague rules with them. Decide the output: fit yes, no or unknown, plus which rule failed.

### Step 1: label 50
- Pick 50 accounts from their TAM list, mixed on purpose: clear fits, clear misses and some borderline ones.
- They label each one themselves: fit and rule failed. Columns: account, domain, your label, your rule failed, model label, model rule failed, model reason, agree.
- If they keep hesitating on a row, the rule isn't clear. Fix the rule before going on.
- If you can create files, give them the eval sheet as a CSV with those columns.

### Step 2: the prompt
- Fill in the classify template (`prompt-templates.md`) with their rules.
- Use only the data given; "unknown" allowed; JSON only with fixed fields; `evidence` quoted from the data; the account's data last, inside tags.
- Pick the smallest model they think could do it.

### Step 3: test
- Run the prompt on the same 50 (in Claude Code, or a short script). Put the model's answers next to theirs.
- Agreement = matching rows ÷ 50.
- Go through every disagreement with them. For each, name the cause:
  - **Unclear prompt:** the rule could be read two ways. Fix the wording.
  - **Missing data:** the account data doesn't contain what the rule needs. Fix the input (more data from the data API), or accept "unknown".
  - **Wrong label:** they scored it wrong. Fix the label.
- Count which way it's wrong: model "yes" where they said "no" (wasted SDR time) and model "no" where they said "yes" (lost pipeline). Ask which costs them more.
- Optional drift check: run the 50 again and count changed answers.

### Step 4: fix and retest
- Agree the bar before retesting, for example 45 of 50. It's their call.
- Fix on the first 30 rows, confirm on the last 20, so the prompt isn't tuned to the exact test rows.
- If the small model can't reach the bar after the prompt is fixed, try the next model up and compare cost.

### Step 5: cost the full run
- Tokens used on the 50 ÷ 50 = tokens per row (thinking included).
- Run "Cost an AI step" below for the full list.

### Step 6: scale
Only when the bar is met. Then spot-check 20 random rows from every big run. Check every answer in code before it goes anywhere: valid JSON, allowed values, evidence present.

## Cost an AI step

Ask for, in order:
1. **What the step does** (which of the four jobs).
2. **Tokens in per row.** Best: measured (tokens used ÷ rows). If they don't have it, estimate from what goes in (rules plus row data) and say it's an estimate to replace with a measurement.
3. **Tokens out per row,** including thinking if the model thinks.
4. **The model and its prices.** Use `framework.md` (with the date), or the learner's own vendor prices.
5. **Rows per run,** and how often it runs.

Then show the sum line by line:
- In: tokens in × input price ÷ 1,000,000
- Out: tokens out × output price ÷ 1,000,000
- Cost per row = in + out
- Cost per run = cost per row × rows
- Per month = cost per run × runs per month (if it repeats)

Then, only where it changes the answer:
- Batch halves it if results can wait.
- Caching cuts the cost of the repeated rules.
- A smaller model, if it meets their bar.
Always state the price date and that prices change.

## Check my prompt or results

### A prompt: the checklist
Say pass or fix for each, with one line of why:
1. **Invented facts:** does it say to use only the data given, allow "unknown" or null, and ask for evidence, quotes or sources?
2. **Confident wrong scores:** is there a plan to test it against their own labels? (Confidence fields are fine, but not as accuracy.)
3. **Drift:** are the rules specific, the fields fixed and the values from an allowed list?
4. **Out-of-date knowledge:** does it rely on the model's memory for company facts? It shouldn't: send fresh data.
5. **Hidden instructions:** is scraped text inside tags and called data? Does any output trigger an action without a check?
Also: is the output JSON only? Is the row's data last? Is it the smallest model worth testing?
Finish with the single most useful fix.

### Results: what to look for
- Scores with no evidence, or evidence not in the data sent.
- Evidence that contradicts the score (for example "22 staff" with fit "yes" on a 50 to 500 rule).
- Values outside the allowed list, missing fields, broken JSON.
- Too many "high" confidence answers on borderline rows.
- Odd answers on a few rows that might come from text in the scraped page.
Then: how many of these rows have they labelled? If none, the next step is labelling 50.
