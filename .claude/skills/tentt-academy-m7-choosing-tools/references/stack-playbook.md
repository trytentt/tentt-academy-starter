# Stack playbook

## Pick my stack
1. **The company.** Ask one at a time: how big is it, are you inside it or building for it, what's the monthly budget for tools, what matters most (speed, control or one place for everything), and who will look after the system.
2. **Choose the starting point.** Enterprise with budget and a team that wants one place: Clay. Otherwise: Claude Code and one data API. Not sure: start lean.
3. **List the boxes.** From their target map. If they don't have one, list the jobs their system needs to do, or use Ledgerly.
4. **Go box by box.** For each: the job, the trigger (schedule or event), the volume, who looks after it. Then the tool, from David's picks in `framework.md`, and one line on why that ties to the four things.
   - If the company already has a tool that does the job, keep it.
   - Recurring or event-triggered: n8n (or Trigger.dev). High volume or custom logic: code on Railway or Render.
   - Enrichment: by the countries they sell into. Validation before every send.
5. **Cut.** Remove any tool that isn't doing a job on the map. Fewer tools is better if every box still has one.
6. **Give the stack plan.** One line per box: job, trigger, volume, who looks after it, tool, why. Point out anything to test before committing (enrichment coverage on 50 rows, the sequencer's API and reply webhooks, the CRM's API).

## Check my stack
For each, say pass or fix, with one line of why:
1. Every box on the map has a tool, and every tool has a box.
2. The starting point fits the company (Clay for an enterprise with budget; lean otherwise).
3. No two tools do the same job without a reason.
4. Recurring and event-triggered jobs run by themselves (n8n, Trigger.dev or code), not by hand.
5. High-volume jobs aren't squeezed into a self-hosted n8n that's timing out.
6. The sequencer has an API and reply webhooks, and connects to the CRM.
7. The CRM can be read and written through an API, and can tell the system when something changes.
8. Enrichment fits the countries they sell into, and was tested on their own accounts.
9. Every email is validated before it's sent.
10. Someone named looks after it, and they can see when it breaks.
Then give the single most useful change.

## Compare two tools
1. Ask the job, the company, and what they already use.
2. If the lesson treats them as equals, say so. Then help them choose on their situation: what's already in place, the price at their volume (check the tool's own site), who looks after it, and which connects better to the rest of their stack.
3. If the lesson separates them (HubSpot vs Attio; LeadMagic vs Prospeo by country), use the lesson's line.
4. Never invent features or prices. Suggest a small test: 50 rows, one workflow, or the free plan if there is one.
