---
title: "Hyleform"
seoTitle: "Hyleform: Explore a Subject and Keep Your Place"
description: "A completed experiment that tested four ideas about how information could work on the web, and what each one showed."
contentTitle: "Explore a Subject and Keep Your Place"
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
      title: "Hyleform 3D Solar System"
      src: "hyleform-hero.webp"
---

## The Brief

Learning about something online usually means going from page to page. What if you could stay in one place instead? You could choose a subject, read as much as you want, compare it with something else and step back, without losing track of where the facts came from.

I've been curious about this since around 2000, when I published a website shaped like a tablet, with a frame that stayed put while the content inside it changed. Hyleform was my chance to test the idea properly with what browsers can do now.

I built a working engine and a solar system demo. You can drag a planet along its orbit to move time, turn one around in 3D, or drop one onto another to compare them. I used it to test four ideas. Here's what I tried and what I found.

## Can You Explore a Subject Without Losing Track?

The demo opens on a 3D solar system. Drag any planet along its orbit and time moves with it, so the other planets move too, each at the right speed compared with the rest. Take Neptune a short way and years go by, while Mercury circles the Sun dozens of times. Open a planet, come back, and the system is just as you left it.

Choose Mars and it becomes the main subject, with related subjects listed around it. You can read a single sentence or keep going all the way down to the sources. Drop Earth onto Mars and their facts line up side by side.

The Sun, the planets and the Moon also open in 3D on their own. Drag to turn one, with a second body beside it at the same scale, so you can see how small Earth is next to Saturn. The surfaces are illustrations, but the sizes, the tilts, the orbit speeds and Saturn's main rings all come from cited NASA figures. The full solar system isn't to scale, because it has to fit on one screen, and the page says so.

**The result:** Yes. However you open, split or compare a subject, it keeps its name, its meaning and its sources. An automated test confirms that across 300 random sessions of 60 actions each.

![Mars as the main subject in the Hyleform demo, with Earth pinned and related subjects around it](hyleform-field.webp)

![Mars and Earth compared side by side, with a numbered source beside each value](hyleform-compare.webp)

![Saturn and its rings in 3D, with Earth beside it at the same scale](hyleform-3d.webp)

## Can Every Input Share the Same Actions?

People click, tap, type, talk and follow links, and now AI agents use websites too. I wanted all of them to work through one small set of actions, such as choose, open, compare and go back.

**The result:** Yes. Every action goes through the same check before anything happens, so an AI agent can't do anything a person couldn't. The same engine runs the phone layout too, and none of the actions are taken away.

![Two phone views of the demo: Mars with its actions, then related subjects with the Moon listed under Earth](hyleform-lens.webp)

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
