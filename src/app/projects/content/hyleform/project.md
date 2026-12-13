---
title: "Hyleform"
seoTitle: "Hyleform: Information That Behaves Like Matter"
description: "A framework concept where information keeps its identity as you unfold it, compare it or change its form, shown with an interactive solar system."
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
status: "In Development"
featured: false
publishDate: "2026-12-12"
updatedDate: "2026-12-12"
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

I'm developing Hyleform to see whether information on a screen can behave more like a physical object. You pull a subject closer, open it up, set it next to another one or listen to it, and it stays the same subject the whole way through.

The idea isn't new for me. Around 2000 I published a website shaped like a tablet, using HTML frames so the shell stayed put while the content inside it changed. Hyleform picks that thread back up with what browsers can do now.

It's still a concept. The demo at hyleform.com runs on a solar-system catalog, and I'm keeping the code private until it's ready for more kinds of content. I own the concept and the implementation.

## Start With Laws Instead of Components

Most interface frameworks start from components. Hyleform starts from twelve laws, borrowed loosely from physics, that describe how information behaves when someone acts on it: gravity, mass, orbit, inertia, elasticity, compression, division, fusion, memory, decay, transformation and conservation. Conservation is the one every other law has to respect. Whatever happens to a subject, it keeps its identity, its meaning and its origin.

Nobody has to learn the laws to use it. You work with a few plain actions, like choosing a subject, More, Show less, Compare and Back. They're the same whether they come from a mouse, a keyboard, your voice, a link or an AI agent, and each one is checked at the same boundary, so an agent can't do anything a person couldn't.

The engine is also deterministic. The same actions always produce the same scene, and no AI model writes anything while you read. Every word, fact and relationship in the demo was written in advance.

## Let Relationships Arrange the Field

Those relationships are the first thing you see. Pick a subject and it moves into focus, with everything else settling nearer or farther depending on how closely it's related. With Mars in focus, its two moons, the Sun and the Solar system come in close as cards, and the other planets wait farther out as names. Everything runs clockwise in solar-system order, evenly spaced, so both sides of the screen stay balanced.

Pinning a subject keeps it on screen while you move on to others, and pushing one away keeps it out of the way until you ask for it again. On a smaller laptop, where not everything fits, the most distant names wait in a row under the field. The layout changes only when you act, never because the pointer passed over something.

![The Hyleform Field with Mars in focus, Earth pinned and the rest of the solar system arranged by relationship](hyleform-field.webp)

## Unfold Instead of Enlarging

Each subject is written in up to five layers, from a one-line essence down to the evidence behind it. More opens all of them at once, and Show less folds the subject back to its essence. Pinching, or pressing + and −, moves one layer at a time. The text stays the same size as it opens; there's just more of it.

Longer articles, like Mars and Earth, also open and close one section at a time, and every section has its own link, so you can send someone straight to the surface of Mars. Separate breaks a subject into its parts, the way the Solar system splits into planets. Form can show the same subject as text, an image, a pattern of its layers or audio, and Back undoes any step.

![Mars at explanation depth in the Field, with the layers, sections, Separate and Back explained](hyleform-depth.webp)

## Compare Without Rewriting the Originals

From Mars you can also choose Compare with Earth. The two planets line up in a table beside the original, and each value keeps its unit, its date and its NASA source. If one planet is missing a value, the cell is marked as missing instead of filled with an estimate. Close the comparison and both planets are exactly as you left them.

![The comparison of Mars and Earth, with fusion, sources, missing values and undo explained](hyleform-compare.webp)

## Keep Every Action on a Phone

All of this works on a phone too. Below 1,100 pixels wide, the same scene becomes the Lens, a single column you read from top to bottom. It's the same engine underneath, so a link opens the same view on either layout. Moons are tucked under their planet with a small connecting line, and none of the actions go away.

Listen reads a subject aloud, with pause, resume, stop and a choice of voice. In browsers that support speech recognition, Speak takes voice commands, but only after you press it, and the page tells you the browser's speech service may process what you say. The main actions also have keyboard shortcuts.

![Two phone views of the Lens: Mars in focus with its actions, then nearby subjects with the Moon nested under Earth](hyleform-lens.webp)

## Publish Every Subject as a Real Page

Search engines don't press buttons, so every subject also exists as a complete HTML page that loads before any script runs. Crawlers, AI answer engines and people without JavaScript all get the full text, facts and citations. Each page has its own title, description, canonical address and structured data with a breadcrumb trail, and an llms.txt file lists every subject for AI tools. Once JavaScript loads, the page turns into the interactive view.

A real site also needs to know what visitors do once they arrive. Hyleform can send each action to Google Tag Manager as an event, ready to use as a conversion. What people search for or say out loud is never sent. Every page also ends with small Privacy and Terms links.

![The published Mars page with JavaScript turned off, beside an excerpt of its title, canonical link and JSON-LD](hyleform-publishing.webp)

## Test the Laws as Invariants

Writing the laws down precisely made them testable. The unit tests check that identity, meaning and origin survive every form, layer, split and comparison, and one of them checks every invariant across 300 random sessions of 60 actions each. Playwright runs the acceptance tests in Chromium, Firefox and WebKit. Nothing runs as an inline script, so the pages are ready for a strict Content Security Policy. With reduced motion turned on, every action still works without the animation.

There's a lot left to prove. The catalog is sample content, the watercolor plates are generated illustrations and three of the planets still use temporary images. Voice accuracy and usability also need testing with real people.

[Visit Hyleform](https://www.hyleform.com) or [read the laws](https://www.hyleform.com/framework.html).
