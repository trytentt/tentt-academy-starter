# Module 6 framework: how LLMs work, cost, model choice, failure modes, the method

## How an LLM works
An LLM (large language model) takes text in and writes text out. It predicts the most likely next piece of text, adds it, and predicts again until the answer is done.
- It doesn't look things up unless you give it data or a search tool.
- It always produces an answer. "I don't know" has to be allowed in the prompt.
- It sounds the same whether it's right or wrong. Confidence is a writing style, not accuracy.

Key line: "An LLM is a fast, cheap, confident intern. Check its work before you trust it."

## Tokens and context
- **Token:** a chunk of text, often part of a word. Prices, limits and speed are counted in tokens. Don't estimate by hand: Claude Code shows tokens used, and Anthropic's API has a free token-counting endpoint. Measure a few real rows.
- **Context window:** how much a model can read at once (prompt, rules, data and answer together). Current Claude models: up to 1 million tokens (Anthropic's model docs, December 2026).
- Bigger input isn't better: every token costs money on every row, and irrelevant text gives the model more to get wrong. Send what the rule needs.

## Cost

### Prices (Anthropic API, per million tokens, input / output, as of December 2026)
- Claude Haiku 5.5: $0.10 / $0.50 (prompts up to 100,000 tokens; $0.50 / $2.50 above)
- Claude Sonnet 5.6: $2 / $10
- Claude Opus 5.6: $4 / $20
- Claude Fable 5.2: $8 / $40

Prices change: always tell the learner to check the vendor's pricing page before a real run. For other vendors, use the prices the learner gives you.

### The sum
Cost per row = (tokens in × input price + tokens out × output price) ÷ 1,000,000
Cost per run = cost per row × rows

### Worked examples (from the lesson)
- **One fit score:** 1,500 tokens in (about 700 of rules and instructions, 800 of account data), 150 out.
  - Sonnet 5.6: $0.003 + $0.0015 = $0.0045 a row; 5,000 accounts = $22.50.
  - 5,000 accounts on the others: Haiku 5.5 about $1.13; Opus 5.6 $45; Fable 5.2 $90.
- **Research from website pages:** 15,000 tokens in, 400 out.
  - Sonnet 5.6: $0.034 a row, $170 for 5,000. Haiku 5.5: about $8.50 for 5,000.
- **With thinking:** a fit score that thinks for 500 tokens on Sonnet 5.6 goes from $0.0045 to $0.0095 a row.

### What changes the number
- **Thinking:** current models can reason before answering; thinking tokens bill as output. Set effort low for simple scoring, and measure.
- **Batch:** Anthropic's Message Batches API runs jobs in the background at half the price.
- **Caching:** repeated input (the rules) is billed at a fraction of the normal price. On Opus 5.6 and Sonnet 5.6, cached reads cost a twentieth of normal input ($0.20 and $0.10 per million, December 2026). Put the fixed part first and the row's data last.
- **The real number** comes from the 50-row test: tokens used ÷ 50 × full list.

## Small or large model
Rule: **use the smallest model that agrees with your labels.**
- Classify and extract at volume: start small.
- Research across messy pages: start in the middle, test small.
- Draft anything a prospect reads: start large.
Then let the test decide. If the small model agrees as often as the bigger one, the bill drops by up to twenty times.

## JSON in, JSON out
- Send the input as JSON with clear field names.
- Ask for JSON back with fixed fields and allowed values.
- Check every answer in code: valid JSON, every field present, values from the allowed list. Anything else goes to "check by hand", never into the CRM.
- Most APIs can force a schema (structured outputs). In Claude Code, asking for "JSON only, these fields" and checking works.
- Fields like `rule_failed` and `evidence` make a score checkable.

## The four jobs
1. **Classify:** put a row in a bucket (fit, segment, persona, routing). Easiest to test against labels.
2. **Extract:** pull fields out of text. The answer must be in the text, or it's null.
3. **Research:** answer a question from sources (pages or a search tool), with a URL for each claim; "not found" allowed.
4. **Draft:** write something a person will read. Only use facts given; a person or a rule checks it before it's sent.

## The five failure modes and their guards
1. **Invented facts.** Give it the data, tell it to use only that, make it quote where each fact came from, allow "unknown". A fact with no quote isn't used.
2. **Confident wrong scores.** Never use the model's confidence as accuracy. Measure against your own labels.
3. **Different answers each run (drift).** Clear rules, fixed fields, allowed values, the same prompt. Test: run the 50 twice and count changed answers; more than a few means the rules leave room to guess.
4. **Out-of-date knowledge.** Knowledge stops at the training date, silently. Never ask for company facts from memory; pull fresh data from a data API and have the model work on that.
5. **Instructions hidden in pages (prompt injection).** Wrap scraped text in tags and say it's data; check every answer against allowed fields and values; no model output triggers an action (sending an email, updating a deal) without a check in between.

## The method: label, prompt, test, then scale
1. **Label:** 50 accounts, mixed on purpose (clear fits, clear misses, borderline). Score each yourself with the same output the model gives. If you can't decide, the rule isn't clear: fix it now.
2. **Prompt:** write the rules into the classify template. Start with the smallest model you think could do it.
3. **Test:** run on the same 50; put answers side by side.
   - Agreement = matching rows ÷ 50 (44 of 50 = 88%).
   - Read every disagreement: unclear prompt (fix the prompt), missing data (fix the input) or a wrong label (fix the label).
   - Which way is it wrong? Saying "yes" to bad accounts wastes SDR time; saying "no" to good ones loses pipeline.
   - Set the bar before testing, for example 45 of 50. Fix on the first 30, confirm on the last 20, so you don't tune to the test.
   - Cost it from the tokens used on the 50.
4. **Scale:** only when it meets the bar. Then spot-check 20 random rows from every big run.

**Why 50:** three good rows tell you nothing; mistakes show up around row 40. Fifty shows the pattern and takes about an hour to label. A bad prompt caught at 50 rows costs cents; at 5,000 it costs the run plus every bad score already in the CRM.

**Common mistake:** checking three rows, then running 5,000.
