---
title: "Hyleform"
seoTitle: "Hyleform: A Solar System You Can Drag"
description: "An experiment in exploring a subject without leaving the page."
contentTitle: "A Solar System You Can Drag"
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

Around 2000 I published a website shaped like a tablet. It used HTML frames, so the shell stayed put while the content inside it changed. Hyleform is a newer take on that idea. You pick a subject, read as much of it as you like, compare it with another one and go back, all on one screen.

The demo covers the solar system, which suits this kind of reading. Most people already know the planets, there's plenty to compare, and NASA publishes the numbers. The concept and the rules are mine, and I used AI coding tools to help build it.

## Getting the Planets to Move

The demo opens on a 3D solar system that you can drag. Pull one planet along its orbit and time goes with it, so the others move too, each at the right speed compared with the rest.

Those speeds are a long way apart. Neptune takes about 164 years to go around the Sun, and Mercury takes 88 days. Drag Neptune a quarter of the way around and Mercury has to make about 170 trips in the same few seconds. You can't follow a ball moving that fast, so the demo draws it as a streak along its orbit.

Distance caused a similar problem. Neptune is about 30 times as far from the Sun as Earth is, so at true scale the inner planets crowd into the middle where you can't grab them. I pulled the orbits closer together and made the planets bigger, and a note on the page says so. For the real proportions, you can open any planet in its own 3D view with a second body beside it at the same scale. Earth looks tiny next to Saturn.

![Saturn and its rings in 3D, with Earth beside it at the same scale](hyleform-3d.webp)

## Keeping Track of the Facts

Click Mars and it moves to the center, with its moons and the Sun close by. You can read a short summary or keep opening it until you reach the sources.

![Mars as the main subject in the Hyleform demo, with Earth pinned and related subjects around it](hyleform-field.webp)

Drop Earth onto Mars and the two line up in a table, with a numbered source beside each value. If there's no published number, the table shows a dash.

![Mars and Earth compared side by side, with a numbered source beside each value](hyleform-compare.webp)

Some numbers need more than a source. The Sun turns at different speeds at different latitudes, so its rotation period has to say which latitude it's for. Details like that are easy to lose when content gets split up and rearranged, so I made it a rule that a subject keeps its name, its meaning and its sources whatever you do to it. One of the tests checks that rule by running 300 sessions of 60 random actions.

## Pages, Phones and AI Agents

Interactive sites can be hard for search engines to read, so each subject is an ordinary web page first. It has its own address, and the text and sources are there before any script runs. The interactive parts load on top of that, so you can still read everything with JavaScript turned off.

The controls share a common base too. Mouse, touch, keyboard, voice and AI agents all use one short list of actions, and every action gets the same check before it runs. The phone version uses the same list. It's laid out as a single column, and you can do everything there that you can on a desktop.

![Two phone views of the demo: Mars with its actions, then related subjects with the Moon listed under Earth](hyleform-lens.webp)

## What I Learned

I started with twelve rules borrowed loosely from physics, such as gravity, orbit and memory. They helped me design it, but visitors don't need to know them. One of the internal words, "essence," did reach the screen early on as the name for the shortest version of a subject. It's called a summary now.

I also learned how much writing this approach asks for. A subject can have up to five levels of detail, and every fact needs a source. In the demo, only Mars and Earth have all five.

That amount of work makes sense for some sites more than others. I had hoped for something general enough to build any website, and what I ended up with is good at one kind, where someone needs to understand or choose between a small group of related things. Roofing materials, heating systems, lessons and museum collections all fit, and the Hyleform site has [a longer list](https://www.hyleform.com/framework.html#uses). I'd use something else for booking, checkout or a landing page. I worked that out by listing real uses after the engine was built, and next time I'd write the list first.

The [demo is live](https://www.hyleform.com) and passes its tests in Chromium, Firefox and WebKit. It runs on sample content, and voice and AI commands have only been tested with simulated input. I haven't tried it with real users yet.
