---
title: "Design Systems"
seoTitle: "Design Systems for Websites, Shopify and Email"
description: "How I use shared styles, reusable components and working prototypes across email, Shopify and client sites."
contentTitle: "Design Systems: The Habit I Never Named"
achievementTitle: ""
tags:
  - "Design Systems"
  - "CSS"
  - "Shopify"
  - "React"
  - "Figma"
category: "Design"
status: ""
featured: true
readTime: "6 min read"
publishDate: "2026-09-23"
updatedDate: "2026-11-18"
links:
  demo: "/projects/shopify-migrations"
author: "Brett Snyder"
excerpt: "The email template, landing-page library and Shopify sections behind the way I build and hand off design systems."
keyAchievements: []

media:
  items:
    - type: "image"
      src: "design-systems-hero.jpg"
      title: "Design systems in practice"
---

I was building design systems before anyone I worked with called them that. The first was a master email template. Later came a landing-page library, Shopify sections and the foundations I use for client sites.

Each started with a practical problem: too many campaigns to build individually, several brands sharing the same CMS, or a theme that couldn't handle the pages Marketing needed.

The useful part has always been the handoff. Someone else needs to understand the values, assemble the parts and make changes without having to reconstruct my decisions first.

## What I Mean by a Design System

Brand, design, tokens, components, working components, then a modular library. That's the build sequence in the diagram. Figma is useful for exploring layouts and reviewing decisions; the browser is where I check whether those decisions hold up.

<figure class="design-system-flow">
  <a href="/demo/blog/design-systems/build-flow.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the design-system build flow at full size">
    <img src="/demo/blog/design-systems/build-flow.webp" alt="Design-system build flow: Brand to Figma to Tokens to Components to Working components to a Modular library" width="1376" height="768" loading="lazy">
  </a>
</figure>

These examples come from finished work and its source code. The older libraries grew through campaign work, rather than following that sequence neatly from the start.

I start with shared values for color, type, spacing and motion, then build components that use them. I also check their states, responsive behavior and content requirements. A card needs rules for a long title and a missing image, as well as its default appearance.

For marketing work, page composition matters too. The offer, supporting proof and next action need an order that suits the audience. I carry those decisions into the reusable sections so the next page has a sensible starting point.

I invest in the library when components repeat, several people will edit them, or the work has to survive a platform change. For a one-off page with one owner, a small set of shared styles may be enough.

## My Tokens, Plainly

Most of my web work uses CSS custom properties in `:root` for shared style tokens. Components read those values; theme and section rules override them where needed.

These color tokens come from my shared AOP stylesheet:

```css
:root {
  --primary: #f15a37;
  --primary-dark: #bb452a;
  --blue: #2ab5cd;
}
```

On [this portfolio](/projects/personal-portfolio), for example, the button combines a shared font with a component-owned motion value:

```css
.button {
  --button-hover-lift: 2px;
  font-family: var(--font-primary);
}

.button:hover {
  transform: translateY(calc(-1 * var(--button-hover-lift)));
}
```

The themes supply different text, surface and accent values to the same components. Other rules, including some dimensions, live in the component stylesheet. The important thing is knowing where a value belongs and what changing it will affect.

Here is that component running. It imports the same React button used throughout the portfolio, including its arrow, styles and motion. Change the size or disable it and the measurements update from the rendered CSS.

<iframe class="project-component-demo" src="/demo/portfolio/components" title="Actual portfolio button component: theme, size and disabled controls" loading="lazy" height="700"></iframe>

[Open the component on its own](/demo/portfolio/components). Try the keyboard focus and the light theme too.

## From Custom Emails to a Master Template

My Pearson emails came first. I built campaigns such as [Kent State](/demo/emails/sample1/index.html) and [UF Online](/demo/emails/sample2/index.html) individually.

Later, I created a [master email template for AOP](/demo/emails/master-email/index.html). AOP campaigns kept needing the same structures: a header, an offer, image-and-text rows, actions and a footer. I collected those variations in one commented file.

A designer could copy a complete row, replace its content and retain the nested tables, gutters and alignment. The brand recipes explained which logo and colors to change.

![AOP campaign emails showing shared headers, reusable content rows, actions and footer treatments across product brands](aop-email-campaigns.webp)

*AOP campaign examples from my original artwork. Offers, branding and images change; the repeated rows gave the team a starting point.*

These shared values were written into inline styles and HTML attributes. There were no CSS custom properties in the email. The platform called for a different implementation, so the editing notes and repeatable markup did more of the work.

## Master Blocks: Reuse Under a Deadline

A new marketing director wanted more landing pages, faster, across six product brands. Building each page from scratch wouldn't fit the schedule.

I proposed [Master Blocks](/projects/master-blocks): an HTML/CSS library the team could use in WordPress and a custom .NET CMS. CSS variables held the palette and font. Shared classes handled type sizes and spacing. Brand rules, core styles and campaign overrides had separate areas in the stylesheet.

Each section kept its wrapper, content and controls together. The team could duplicate a benefits block, move an image-and-text section or remove a module. Flexbox handled the rows and mobile stacking.

![The LIFEPAC campaign example assembled from the Master Blocks hero, lead form, introduction and benefit modules](campaign-composition.webp)

*The offer and form lead the LIFEPAC example; the introduction and benefits follow. These are sections assembled into a page, with a defined role for each.*

Earlier A/B tests and heatmaps informed that order. I put the strongest offer and form near the top for those campaigns, then used the remaining sections to answer questions and support the decision. I'd review that order again when the audience or offer changed.

The system reduced landing-page production time by 40% across more than 50 pages. It also gave Marketing something they could edit in the tools they already used.

<video controls playsinline preload="none" poster="/demo/blog/design-systems/master-blocks-tabs-poster.webp" width="1280" height="540">
  <source src="/demo/blog/design-systems/master-blocks-tabs.mp4" type="video/mp4">
  <a href="/demo/blog/design-systems/master-blocks-tabs.mp4">Watch the original Master Blocks subject selector.</a>
</video>

*The subject selector running in the original HTML/CSS library. Its icons and panel styles come from that code. The archive has keyboard and mobile repairs.*

[Explore the original module library](/demo/master-blocks/aop-master-lp-blocks.html).

## Shopify: Carrying the Library Across Themes

For [AOP and Ignite Christian Academy](/projects/shopify-migrations), I built Liquid sections with schema settings for content, media, layout, spacing and actions. Marketing could configure those settings in Shopify's theme editor.

The section families carried across both migrations, with integration work for Kalles on AOP and Horizon on Ignite. I kept the custom marketing work in its own `MKTG-` sections to limit changes to the base theme. Theme updates still needed checking against that integration.

The local `MKTG-tabs-block.liquid` source shows how the editor settings reach the styles. Each section gets its own selector, so changing one instance doesn't restyle every tab section on the page:

```liquid
.tabs-block-{{ sid }} {
  --section-bg: {{ section_bg }};
  --section-padding: {{ section_padding }};
  --section-max-width: {{ se_stts.content_max_width }}px;
  --tab-spacing: {{ se_stts.tab_spacing }}px;
}
```

The schema defines a `tab_layout` setting with `row` and `column` options, plus repeatable Tab Content blocks. Labels, images, copy and actions are content fields. Layout, spacing and active-state colors are section settings.

<video controls playsinline preload="none" poster="/demo/shopify/subject-tabs-poster.webp" width="1280" height="720">
  <source src="/demo/shopify/subject-tabs.mp4" type="video/mp4">
  <a href="/demo/shopify/subject-tabs.mp4">Watch the MKTG subject tabs on AOP's finished storefront.</a>
</video>

*Recorded from AOP's finished Monarch page, using its own tab controls and handlers. The local theme snapshots document the architecture; they aren't a copy of the current production theme.*

[See the finished MKTG sections on AOP](https://aop.com/pages/monarch).

Ignite also needed custom product-detail and collection templates, navigation and a footer. After handoff, the client designers and marketers chose the final artwork, copy, page order and brand treatment.

## Top Web Works: Choosing the Right Starting Point

I now use [three systems at Top Web Works](/projects/topwebworks): customized Tailwind UI for the studio site, a service-site library and an informational-site library.

AMW Hardscape uses the service foundation. Its project photos, service details and estimate actions help a homeowner assess the work and ask for a quote. The fictional Northfield Health demo uses the informational foundation, with goal selection, explanations and a longer introduction to the people and process.

![AMW Hardscape's finished service-detail panel, showing project photography, service information and an estimate action](service-module.webp)

*AMW's service-detail module, captured from the finished site. Photos and service content change; the panel structure and estimate action repeat.*

Within each foundation, clients get their own branding, content and page order. I can put a working homepage in front of an owner early, then use their feedback to finish the site. The shared code leaves more time for the choices specific to that business.

## Working From an Approved System

Once a component and its visual rules are approved, I can explore a variation directly in the browser. Moving, duplicating or removing a block shows how the real layout responds. A working prototype also exposes behavior that a static comp can leave unresolved.

When feedback happens in Figma, I'll bring in screen grabs and annotate the changes there. I used that approach with Master Blocks when Marketing needed a Student Program concept: I assembled it from the existing blocks, then reviewed revisions through screenshots and notes.

Approved styling still leaves interaction decisions to check. I review keyboard focus, validation, loading and error states, and the smaller layouts before calling a new version ready. A new product or visual direction needs its own exploration and review.

## What I Want the Next Person to Know

The files should tell someone which values to use, which pieces to combine and what to check before publishing. As features change, the components and their documentation need to move together. That's the standard I try to meet when I hand a system over.
