---
title: "Hyleform"
seoTitle: "Hyleform: Information That Behaves Like Matter"
description: "A completed experiment that tested four ideas about how information could work on the web, and what each one showed."
contentTitle: "Information That Behaves Like Matter"
achievementTitle: ""
technologies:
  - "TypeScript"
  - "Vite"
  - "Three.js"
  - "Zod"
  - "Playwright"
  - "Vitest"
  - "Vercel"
category: "Prototype"
status: "Completed"
featured: false
publishDate: "2026-12-12"
updatedDate: "2026-12-26"
links:
  live: "https://www.hyleform.com"
keyAchievements: []
media:
  items:
    - type: "image"
      title: "Hyleform Solar System Field"
      src: "hyleform-hero.webp"
---

## The Brief

What if information on a screen behaved like something you could pick up? You could pull it closer, open it, set it beside something else and put it back, and it would still be the same thing.

I've been curious about this since around 2000, when I published a website shaped like a tablet, with a frame that stayed put while the content inside it changed. Hyleform was my chance to test the idea properly with what browsers can do now.

I built a working engine and a solar system demo to test four ideas. Here's what I tried and what I found.

## Can Information Act Like an Object?

In the demo, every planet is one object. Choose Mars and it moves to the center, with its moons close by and the other planets farther out. You can open it a layer at a time, from a single sentence down to the sources, or set it beside Earth and compare the two.

**The result:** Yes. However you open, split or compare something, it keeps its name, its meaning and its sources. An automated test confirms that across 300 random sessions of 60 actions each.

![The Hyleform Field with Mars in focus, Earth pinned and the rest of the solar system arranged by relationship](hyleform-field.webp)

![The comparison of Mars and Earth, with fusion, sources, missing values and undo explained](hyleform-compare.webp)

## Can Every Input Share the Same Actions?

People click, tap, type, talk and follow links, and now AI agents use websites too. I wanted all of them to work through one small set of actions, such as choose, open, compare and go back.

**The result:** Yes. Every action goes through the same check before anything happens, so an AI agent can't do anything a person couldn't. The same engine runs the phone layout too, and none of the actions are taken away.

![Two phone views of the Lens: Mars in focus with its actions, then nearby subjects with the Moon nested under Earth](hyleform-lens.webp)

## Can an Interactive Site Still Be Real Pages?

Very interactive sites can leave search engines with little to read. So I published every subject as a complete web page first, then added the interaction on top.

**The result:** Yes. Each subject has its own address, and the full text, facts and sources are there before any script runs. That works for search engines, AI tools and people without JavaScript.

## Where Does It Fit Best?

My last question was how far one set of rules could stretch, so I compared it with the kinds of websites people actually need.

**The result:** It fits best when someone needs to understand or choose between a small group of related things. Think of roofing materials, heating systems, a lesson or a museum collection. Booking, checkout and landing pages do a different job and need different rules. Now I know when I'd reach for it.

## What I'm Taking Forward

The finished version passes its automated tests in Chromium, Firefox and WebKit. I set the concept, the rules and the direction, and used AI coding tools to help build it. The demo runs on sample content, and voice and AI commands were tested with simulated input, so the next step would be trying it with real people.

The part I'd build on is a simple rule: no fact appears without a source. I'd like to bring that to the promises businesses make online. If a site says "a quote within five days," you should be able to see how often that's true.

[Visit Hyleform](https://www.hyleform.com) or [see where it fits](https://www.hyleform.com/framework.html#uses).
