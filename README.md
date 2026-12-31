# Tentt Academy · Starter repo

The repo to build your go-to-market system from. Clone it, open it in Claude Code, and you have every Foundations lesson skill plus the house rules a real system needs: keys kept out of code, every loop capped, every row keyed, nothing run at volume before it's tested.

It goes with the free Foundations track of [Tentt Academy](https://academy.trytentt.com).

> **The full course is free in Tentt Academy.** Every lesson has the video, the written lesson, AI-ready transcripts and the resources: guides, sheets, prompts and scripts. Sign up free: **[academy.trytentt.com](https://academy.trytentt.com)**

## Set up (5 minutes)

1. Clone it, then open the folder in Claude Code:
   ```
   git clone https://github.com/trytentt/tentt-academy-starter.git my-gtm-system
   cd my-gtm-system
   claude
   ```
2. Copy `.env.example` to `.env` and add only the keys you use. Start with one data API key.
3. Ask Claude: *"What's in this repo, and where do I start?"*

The skills load by themselves. Name the lesson or the job and Claude picks the right one, for example *"Use the Module 4 skill to write my ICP"* or *"Help me pick a tool for every box on my target map."*

## What's inside

```
CLAUDE.md          the rules Claude follows in this project
.env.example       the keys the course uses (copy to .env)
.claude/skills/    one skill per Foundations lesson, plus the process-map skill
data/              your lists and outputs (kept out of git)
```

## The skills

| Lesson | Skill | Use it to |
|---|---|---|
| 1. What GTM engineering is, and the build loop | `tentt-academy-m1-gtm-audit` | Audit a GTM system across six layers and plan the build order |
| 2. Process mapping and scoping a build | `tentt-academy-m2-process-mapping` | Write a build spec and scope your first build |
| 2. Process map | `tentt-academy-process-map` | Draw today and target swimlane maps |
| 3. Data API | `tentt-academy-m3-data-api` | Build your first list with Blitz or GetLeads, and plan its cost |
| 4. ICP, TAM mapping and segmentation | `tentt-academy-m4-icp-tam` | Write your ICP as rules, count and tier your TAM |
| 5. APIs, JSON and webhooks | `tentt-academy-m5-apis-webhooks` | Read API docs, fix errors, send data into a sheet with no duplicates |
| 6. How LLMs work, what they cost, where they fail | `tentt-academy-m6-llms` | Score accounts with an AI step, and cost it per row |
| 7. Choosing your tools | `tentt-academy-m7-choosing-tools` | Pick a tool for every box on your target map |
| 8. Unit economics of a system | `tentt-academy-m8-unit-economics` | Work out cost per meeting and the volume to hit a goal |

Each skill teaches its lesson, helps you do the work, checks it and quizzes you. The videos, written lessons and resources for each one are in [Tentt Academy](https://academy.trytentt.com).

## Using other tools

This starter is set up for Claude Code (`CLAUDE.md` and `.claude/skills/`). The same skills work in other AI tools and agents that read `SKILL.md`, and in chat apps as project files. Install them with the steps in [How to add a skill](https://github.com/trytentt/tentt-academy-free-skills#how-to-add-a-skill) in the free-skills README.

## Updates

The skills change as the course does. Run `git pull` to get the latest. Anything you've put in `data/` or `.env` is never touched.
