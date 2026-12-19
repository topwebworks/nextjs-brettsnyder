---
title: "Director"
seoTitle: "Director: One Central Home for an AI Bot Team"
description: "Director is a custom API that keeps an AI bot team's rules, research and progress in one place, whichever AI does the work."
contentTitle: "Director: One Place for the Whole Bot Team"
achievementTitle: "Saved Work & Recovery"
technologies:
  - "Next.js"
  - "TypeScript"
  - "Supabase"
  - "Claude"
  - "ChatGPT"
  - "Grok Bot"
  - "QStash"
  - "Vercel"
category: "AI Automation"
status: "Production"
featured: false
publishDate: "2026-10-11"
updatedDate: "2026-12-18"
links: {}

keyAchievements: []

media:
  items:
    - type: image
      title: Three bots working from one shared archive
      src: director-hero.webp
---

Director is the one place my AI bots work from. Their rules, assignments, research, documents and progress all live there, and every bot checks in with Director before it starts work.

That makes the AI behind a bot easy to change. When I switch a bot to another service, its saved work stays where it is.

Director has been running since October. The bots had great days and off days, including resets and four days with no AI to run on. Through all of it, Director never lost their saved work. That's more than 200 records and documents so far.

## Why I put it all in one place

Before Director, the work lived inside whichever AI I was using.

I tried scheduled tasks in ChatGPT first. The results piled up in one long chat that I had to search through, and eventually the chat got full.

Next I set up a team of bots in Grok Bot, each with its own guidelines. The first day felt like stumbling into Willy Wonka's factory. The next morning, every bot had been reset. They filled the gaps with guesses, and their work drifted far from the rules I'd tested.

I wanted the rules and the work somewhere I control, so I started building Director that same day.

## What Director keeps

- **Rules and roles.** Every bot has a name, a role and written instructions. If I change a rule while a bot is working, Director catches it at the bot's next save and sends it back to read the new version.
- **Assignments.** Director hands out the work on a schedule or when I ask for it. Only one bot can hold a task at a time.
- **Research and documents.** Findings become records I can review. Documents go into a shared library, linked to the business and assignment they belong to.
- **Progress.** Each bot saves a checkpoint as it goes, so the next session knows what's done and what comes next.
- **Permissions.** Director knows what each bot is allowed to do. Anything that needs my approval stops for my approval.

Once one bot saves its research, the next can use it without repeating the search. I can open the same records from a chat on my own computer.

Ten roles are defined. The two I've used most are Jordan and Leo, who do research and prepare documents. There was also Alex, the project manager, whose main job turned out to be forwarding problems to me. Director can send those to my phone by itself, so I retired the role. Alex took it well.

## How the bots use it

Director is a custom API. There's no app to open. The bots call it to get their instructions, pick up an assignment and save their work. I built it with Next.js and TypeScript, backed by Supabase and hosted on Vercel. QStash handles the schedules and follow-up checks.

![How the bots connect to Director for instructions, assignments and saved work, whichever AI runs them](director-architecture.webp)

Before a bot starts or resumes a task, Director asks it a few questions: where do your instructions come from, which business is this for, and what are you allowed to do? A wrong answer gets corrected before the bot can touch the work. Too many wrong answers and off to HR they go. Not really.

Director also handles routine checks in code, which leaves the bots to do the research and writing.

## The AI is an assignment

In Director, Jordan is a name, a role, a set of rules and a work history. Which AI does Jordan's work is a setting I can change.

- **Claude** runs in the cloud, so my computer can be off. Director starts the run when there's work, and I choose the model for each bot.
- **ChatGPT** runs from the desktop app on its own schedule and checks in with Director while my computer is on.
- **Grok Bot** gives the bots their own computer. I've paused it for now, and its connection is ready when I want it back.

Jordan's work follows the same steps each time, so I gave it to Haiku, Claude's smallest model. One bot works on one service at a time, because two Jordans would do the same work twice.

I run the bots on plans I already pay for, so there's no separate AI bill for each task. If one plan runs out or stops being worth the money, I can give the job to another service that day. A business could do the same with the AI it already uses.

## Save as you go

Imagine a bot researching ten companies. It resets after the fifth.

To continue, the next session needs the five completed records, any unfinished work, and a clear place to start. Director stores the findings and a checkpoint: a short record of what has been completed and the next safe step.

The bots are instructed to save after each meaningful piece of work, such as finishing the research on one company. That leaves very little to redo.

![Illustrative checkpoint: five of ten companies saved, with the returning worker resuming at company six](director-checkpoint.webp)

The fun part was resetting a bot on purpose and finding its saved work still there afterward.

## Picking the work back up

- **Leases control who can work.** A lease gives one worker a temporary claim on a task. Director checks that claim before allowing checkpoint saves or task status changes.
- **QStash covers a bot that goes silent.** Director schedules a check for after the lease expires. If the work has stalled, Director wakes the bot again. On ChatGPT, the next scheduled run picks it up.
- **Boot ID gives away a restart.** On Grok Bot, the computer's boot ID changes after a reset. Director watches for that and looks for work that was interrupted.
- **Saved progress tells the bot where to resume.** The bot reconnects, gets its current instructions and a valid lease, and continues from the last checkpoint.

Director also checks that the work has actually resumed. Failed restarts get a limited number of retries, with pauses between attempts. If a problem doesn't clear, Director records it and can send an alert to my phone.

![Boot ID and QStash recovery signals lead to current instructions, a new session lease and a resumed run with its latest checkpoint](director-recovery.webp)

## One email, once

If a bot resets while an email is going out, the message may already be on its way before anyone records it.

Director writes down what it's about to send and what happened. If the result is missing, the returning bot is told to check and record it before going on, and Director won't send that email a second time. The recipient shouldn't have to help debug my infrastructure.

Director sends the email itself through the Gmail API, so it arrives exactly as written, whichever AI worked on the draft.

## Talking to the team

That first morning also changed what I test. Director's tests cover lost sessions, repeated deliveries, checkpoints and waking a bot on more than one AI.

I can still have a good conversation, explore ideas and ask the team to get things done. Pronto! I should add a bot to manage my kids' birthdays.

Vector diagrams: [architecture](/demo/director/director-architecture.svg), [checkpoint example](/demo/director/director-checkpoint.svg), and [recovery flow](/demo/director/director-recovery.svg).
