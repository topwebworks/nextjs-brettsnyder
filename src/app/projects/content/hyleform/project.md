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
updatedDate: "2026-12-27"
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

Hyleform is an experiment in browsing on one screen. You pick a subject, read more of it, compare it with another one and go back, without loading a new page each time.

The demo uses the solar system, with data from NASA. The engine is written in TypeScript with no UI framework. I set the concept, the rules and the direction, and used AI coding tools to help build it.

## The Solar System

The demo opens on a 3D solar system built with Three.js. Drag a planet along its orbit and the others move with it, each at its own speed. Neptune takes about 164 years to go around the Sun and Mercury takes 88 days, so a quarter turn of Neptune sends Mercury around about 170 times. At that speed Mercury is drawn as a streak.

This view isn't to scale. Neptune is about 30 times farther from the Sun than Earth is, so I put the orbits on a log scale and enlarged the planets to fit everything on one screen. Each planet also has its own 3D view, where it sits beside another body at the same scale.

Three.js loads after the page does, and the scene stops drawing when nothing is moving.

![Saturn and its rings in 3D, with Earth beside it at the same scale](hyleform-3d.webp)

## Reading and Comparing

Click Mars and it moves to the center, with its moons and the Sun close by. More opens the full text, the facts and the sources.

![Mars as the main subject in the Hyleform demo, with its moons, the Sun and other planets around it](hyleform-field.webp)

Drag Earth onto Mars to compare them. The table lines up the same facts for both planets and numbers the source for each value. If a value is missing, the cell shows a dash.

![Mars and Earth drawn to the same scale, above a table with a numbered source beside each value](hyleform-compare.webp)

All of the content lives in one JSON file. Zod validates it during the build, and a fact without a source fails the build. The data is frozen once it loads, so nothing a visitor does can change it.

## A Teaching Tool

I built the demo out so students can use it. It covers the Sun, the eight planets, two dwarf planets and ten moons, and any two can be compared. There are 262 short questions and answers, NASA videos and 214 listed sources.

The build also writes 38 comparison pages for pairs people search for, such as Mars and Earth. The questions are marked up so search engines and AI assistants can read them.

## One Set of Actions

Clicks, taps, keys, voice commands and links all turn into the same few actions, such as focus, expand, compare and undo. One function takes the current state and an action and returns the next state. It never touches the DOM, so the tests can run it without a browser. An AI agent sends the same actions and goes through the same validation.

On a phone, the same state is laid out as a single column with all of the actions still there.

![Two phone views of the demo: Mars with its actions, then related subjects with the Moon listed under Earth](hyleform-lens.webp)

## Static Pages

The build also writes each subject out as a static HTML page with its own URL, text, facts and sources. Search engines can read it, and it works with JavaScript turned off. When the script loads, the page becomes interactive.

## Testing and Results

Vitest covers the engine. One test runs 300 sessions of 60 random actions, checks the state after each one and confirms that every action the page offers still works. Playwright runs the whole site in Chromium, Firefox and WebKit. Everything passes.

The layout works best for a small set of related things that people want to compare, such as roofing materials, heating systems or a museum collection. There are [more examples on the site](https://www.hyleform.com/framework.html#uses). It isn't meant for booking, checkout or landing pages.

Voice and agent commands were tested with simulated input, and no students have tested the site yet. You can try it at [hyleform.com](https://www.hyleform.com).
