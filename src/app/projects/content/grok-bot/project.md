---
title: "Director"
seoTitle: "Director: AI Chat Workflows and Saved Context"
description: "Director kept Grok Bot instructions, research and saved progress available across sessions and resets."
contentTitle: "Director: Building Bots in a World of Resets"
achievementTitle: "Durable Work & Recovery"
technologies:
  - "Next.js"
  - "TypeScript"
  - "Supabase"
  - "Grok Bot"
  - "QStash"
  - "Vercel"
category: "AI Automation"
status: "Retired"
featured: false
publishDate: "2026-10-11"
updatedDate: "2026-12-26"
links: {}

keyAchievements: []

media:
  items:
    - type: image
      title: Grok Bot chat with the connected workers
      src: grok-hero.png
---

*Director is retired, and it did its job: when a bot was reset, its instructions and saved work were still there. I've since moved to ChatGPT's Dot, which has been more seamless and stable for my work. Here's how Director worked and what it proved.*

I dove into Grok Bot and felt like I'd stumbled into Willy Wonka's factory. There was so much to try. I carefully worked through the guidelines for several bots, tested each role, and arranged their schedules around my day. The results were better than I expected.

The next morning, I woke up to alerts that all the bots had been reset.

I didn't know what caused it. The bots tried to repair themselves, filling gaps with assumptions. Their work drifted so far from the guidelines I'd tested that I couldn't use it.

Rebuilding them after every reset would mean repeating all that effort. Not what I expected. I wanted a returning bot to have clear answers to three questions: What am I doing? What has already been saved? What should I do next?

That same day, I started building Director.

## Give my team a home

Director is built with Next.js and TypeScript, backed by Supabase and hosted on Vercel. Grok Bot provides the workers, and QStash delivers scheduled triggers and recovery wakes.

Director stores the team's instructions, assignments, research, document references and progress outside the worker session, so a reset doesn't erase them.

The team has ten defined roles. Alex coordinates work and handles exceptions, Jordan supports career and job searches, Leo researches prospects, and Nina manages sales and client communication. These four bots have been connected to Director.

Each role has its own responsibilities. They share the same process for finding an assignment, saving results, and recovering interrupted work.

![How the workers connect to Director and the saved instructions, tasks, checkpoints and documents in Supabase](director-architecture.webp)

## What the bots do

Each bot's persistent setup is mainly a Grok routine. It identifies the worker, reconnects it to Director, and tells it to follow the instructions Director returns. That gives a fresh session a way back through the factory gates after a reset. No second golden ticket required.

The bots research, evaluate opportunities, write documents, and use their connected tools for permitted actions. During a run, they hold the context and temporary access they need for the assignment. As they work, they save results and progress to Director.

I can update a rule in Director and have workers receive it at their next handoff. The bot's routine continues to serve as its way back into the work.

## Make progress durable

Imagine a bot researching ten companies. It resets after the fifth.

To continue, the next session needs the five completed records, any unfinished work, and a clear place to start. Director stores the findings and a checkpoint: a short record of what has been completed and the next safe step.

The bots are instructed to save after each meaningful piece of work, such as reviewing a company or qualifying a job opening. Work between saves can still be lost. Keeping the saves close to completed pieces limits how much needs to be repeated.

![Illustrative checkpoint: five of ten companies saved, with the returning worker resuming at company six](director-checkpoint.webp)

Documents go into a shared library linked to the business and assignment. Director records each file's location, whether in its backend or a connected document service, so another session or bot can retrieve it.

A returning worker needs current rules alongside those records. Director checks its understanding of a few important points: where instructions come from, which business the task belongs to, and what actions it may take. A wrong answer prompts correction before the worker claims or resumes the task.

These checks catch specific kinds of drift. The bot still has to do careful research and make sound judgments. Or off to HR they go. Not really.

The fun part was pressing Grok's red reset button and finding the saved data still there afterward. That was the test I'd missed on the first day.

## Boot ID to the rescue

I had no reset notification to trigger recovery. Then I noticed that the computer's boot ID changed after a reset. I built the recovery process around four parts:

- **Boot ID signals a restart.** A returning bot reports its computer's boot ID. A changed ID helps Director find work interrupted in that same environment.
- **Leases control who can work.** A lease gives one worker a temporary claim on a task. Director checks that claim before allowing checkpoint saves or task status changes.
- **QStash covers a bot that stays silent.** Director schedules a check for after the lease expires. QStash calls Director, which checks the task and wakes its bot when recovery is needed. This works even when no bot has returned to report a changed boot ID.
- **Saved progress tells the bot where to resume.** The bot reconnects, gets its current instructions and a valid lease, and continues from the last checkpoint.

Director checks that work has actually resumed. Failed restarts get a limited number of retries, with pauses between attempts. Saved progress remains available. Director records unresolved problems and can notify me through configured alerts.

![Boot ID and QStash recovery signals lead to current instructions, a new session lease and a resumed run with its latest checkpoint](director-recovery.webp)

## Check before continuing

A reset during an email send leaves a different problem. The provider may have accepted the message before the bot recorded the result.

Director records the intended action and its outcome. An unresolved action stays visible, and the returning worker is instructed to check the provider and record what happened before continuing. That check helps prevent duplicate sends. The recipient shouldn't have to help debug my infrastructure.

The task's permissions and review points remain in place during recovery. Material prepared for my approval still stops for my approval.

## Less repeated work

Director handles routine checks in code, leaving the bots to evaluate prospects and draft useful replies. When Leo saves research, Nina can use it for a follow-up without repeating the search. I can review their work from the same record. Director also sends email itself through the Gmail API rather than the Grok Bot mail connector, so links arrive exactly as written.

## What Director proved

That first reset cost me the whole setup. Here's where Director made the difference:

- **Saved work survived.** When I reset the bots on purpose, their own memory was gone. Their instructions, records and progress in Director were still there.
- **Resets no longer went unnoticed.** Grok Bot sent me no reset notice, but Director caught a real one at about 5 a.m. from the changed boot ID.
- **Interrupted work could pick up where it stopped.** In a simulated crash, four busy bots lost their computer at once. Each continued from its last checkpoint without repeating saved work.
- **I could see what really got done.** One day it looked like the scheduled runs had done nothing. Director's records showed the finished work, so I had it send a summary of each run to my phone.
- **The work wasn't tied to one AI.** I moved one bot from Grok to Claude with the same role, rules and saved records, and it completed its first full assignment there.

## Why I moved on

Director did what I built it to do. Then the tools around it got better.

I used Grok Bot through a Cursor plan for almost three months. For my work, it didn't measure up to Codex and Claude, and it wasn't as stable as ChatGPT's Dot. With Dot, I no longer needed a separate system to keep everything on track.

Cost was the other reason. Cursor charged API rates for models from other companies, such as Claude and GPT, so long sessions added up quickly. API pricing belongs in the AI apps I build, where each call serves a user. It doesn't belong in the tools I build them with. There, a flat monthly subscription gets me more work for the money, and I know the price up front.

So I retired Director. I'd still use its main ideas with any AI: save progress in small steps, keep the rules in one place, and check what already happened before trying again.

Vector diagrams: [architecture](/demo/director/director-architecture.svg), [checkpoint example](/demo/director/director-checkpoint.svg), and [recovery flow](/demo/director/director-recovery.svg).
