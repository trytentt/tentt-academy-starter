# Module 6 lesson: detailed breakdown

> Built from the script and the written lesson; update from the recording.

**Lesson:** Foundations, Module 6: How LLMs work, what they cost, where they fail
**Teacher:** David, who runs Tentt, a GTM engineering firm and consultancy.
**Format:** a short video (about 6 to 7 minutes, three chapters, one Claude Code demo), with the bulk of the lesson written in Tentt Academy under it.

This is a breakdown, not a transcript. Paraphrase it; don't present it as David's exact words.

---

## The big idea in one paragraph

Adding AI to a GTM system is easy; adding AI you can trust isn't. An LLM is a fast, cheap, confident intern: it predicts the most likely answer, it doesn't look things up, and it sounds sure whether it's right or wrong. So every AI step needs three things before it runs on a full list: a known cost per row and per run, the smallest model that does the job, and a measured accuracy against your own labels. The method is label, prompt, test, then scale.

## Key themes

1. **How it works shapes how you use it.** Text in, prediction, text out. No lookup unless you give it data. It always answers. Confidence isn't accuracy.
2. **You pay by the token.** Price per million tokens means nothing until it's a cost per row and per run.
3. **Start small.** Use the smallest model that agrees with your labels.
4. **Answers a system can read.** JSON in, JSON out, fixed fields, checked in code.
5. **Four jobs.** Classify, extract, research, draft.
6. **Five failure modes, each with a guard.**
7. **Label, prompt, test, then scale.** Fifty rows before 5,000.

## Key messages (the lines to remember)

- "An LLM is a fast, cheap, confident intern. Check its work before you trust it."
- "Text in, text out, paid by the token."
- "Turn the price into a cost per row."
- "Use the smallest model that agrees with your labels."
- "Three good answers tell you nothing. The mistakes show up at row 40."
- "Label, prompt, test, then scale. Never skip the test."

---

## Section by section

### Intro: Ledgerly has 5,000 accounts
Ledgerly (made up) has 5,000 accounts in its TAM. Today an SDR opens each website and decides fit by gut feel; nobody gets past the first few hundred. The AI step should give a fit score on every account, a reason a person can check, and a cost known before it runs.

### How an LLM works
Your text goes in (prompt, rules, the account's data), split into tokens: chunks of text, often part of a word. The model predicts the next token, then the next. It doesn't look anything up. You pay for tokens in and out, priced per million; output costs more. Three consequences: no lookup unless you give it data; it always answers unless you allow "unknown"; it sounds the same right or wrong.

### Tokens and context
Measure tokens, don't estimate: Claude Code shows tokens used; Anthropic has a free token-counting endpoint. The context window is how much the model reads at once (current Claude models: up to 1 million tokens). Bigger input costs more on every row and gives the model more to get wrong, so send what the rule needs.

### What it costs
Prices per million tokens (Anthropic API, December 2026): Haiku 5.5 $0.10 / $0.50, Sonnet 5.6 $2 / $10, Opus 5.6 $4 / $20, Fable 5.2 $8 / $40. One fit score is about 1,500 tokens in and 150 out: on Sonnet 5.6 that's $0.0045 a row and $22.50 for 5,000 accounts; about $1.13 on Haiku, $45 on Opus, $90 on Fable. A research job reading 15,000 tokens of pages costs $170 for 5,000 on Sonnet and about $8.50 on Haiku. Three things change the number: thinking tokens bill as output (500 thinking tokens more than doubles a Sonnet fit score), batch halves the price, and caching makes the repeated rules much cheaper. The real number comes from the 50-row test. "Prices at the time of recording; they'll change."

### Small or large model
Use the smallest model that agrees with your labels. Start small for classify and extract, in the middle for research, large for drafting what a prospect reads. Let the test decide.

### JSON in, JSON out
Send the account as JSON; ask for JSON back with fixed fields and allowed values (fit, rule_failed, evidence, confidence). Check every answer in code; anything invalid goes to a "check by hand" pile. `rule_failed` and `evidence` are what make a score checkable.

### The four jobs
Classify (a bucket), extract (fields from text, or null), research (an answer from sources, with URLs), draft (text a person reads, only from given facts, checked before sending). Each has a template in the resources.

### Five ways it fails
1. Invented facts: give it the data, make it quote, allow "unknown".
2. Confident wrong scores: check against your labels, not its confidence.
3. Different answers each run: clear rules, fixed fields, same prompt; run the 50 twice to check.
4. Out-of-date knowledge: send fresh data; never ask for company facts from memory.
5. Instructions hidden in pages: scraped text is data inside tags; check answers; no output triggers an action without a check.

### Label, prompt, test, then scale
Label 50 accounts yourself (mixed: fits, misses, borderline). Write the rules into the prompt, smallest model first. Run on the same 50; agreement = matches ÷ 50. Read every disagreement: unclear prompt, missing data or a wrong label. Check which way it's wrong. Set the bar first (for example 45 of 50); fix on 30, confirm on 20. Cost it from the tokens used. Then scale, and spot-check 20 random rows from every big run.

### Common mistake
Checking three rows, then running 5,000. Label 50, measure, fix, test again. Then scale.

### Demo: scoring Ledgerly's accounts
In Claude Code: 20 accounts already labelled by hand; Claude scores them with the classify prompt (JSON with fit, rule_failed, evidence, confidence), fills in the model's columns, works out the agreement and lists the disagreements; one disagreement is read out and diagnosed; then Claude works out the tokens used, the cost per row and the cost for 5,000 accounts.

### Recap
You pay per token: work out the cost per row first. Start with the smallest model that agrees with your labels. Label, prompt, test, then scale.

### Resources
The written lesson (in Tentt Academy), prompt templates for the four jobs, an eval sheet (labels side by side, agreement by formula), a cost calculator, and this skill.

### Your task
Label 50 of your own TAM accounts, write the classify prompt, run it on the same 50, measure agreement and fix until it meets your bar, then work out the cost of running it on your full TAM.
