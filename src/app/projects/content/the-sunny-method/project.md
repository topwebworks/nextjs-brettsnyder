---
title: "The Sunny Method"
seoTitle: "The Sunny Method: Wix to Shopify Spa Website"
description: "A Queen Creek spa's Wix website and store rebuilt on Shopify, with Mangomint booking and chat built in, treatment pages, a migrated catalog, and local search content."
contentTitle: "Moving a Spa from Wix to Shopify"
achievementTitle: "Project Takeaways"
technologies:
  - "Shopify"
  - "Horizon"
  - "Liquid"
  - "JavaScript"
  - "Mangomint"
  - "Search & Discovery"
category: "E-commerce"
status: "Production"
featured: false
designSystem: true
publishDate: "2026-12-10"
updatedDate: "2026-12-10"
links:
  live: "https://thesunnymethod.com/"
keyAchievements:
  - type: "technical"
    icon: "✓"
    title: "Wix to Shopify Rebuild"
    description: "A Shopify website and store with Mangomint booking built in."
    metrics:
      - "Moved the website and its 45-product store from Wix to Shopify."
      - "Adapted custom sections for Horizon 4.5.0 without editing core files."
      - "Built Mangomint booking and web chat into every page."
      - "Wrote most of the site's content, including ten service pages, six city pages, and a skin care blog."
      - "Set up collections and Search & Discovery filters, including skin type and concern."
      - "Added SEO, AEO, and GEO metadata and structured data."
      - "Launch scope runs from redirects and DNS to Search Console, Tag Manager, and GA4."
media:
  items:
    - type: image
      title: "The Sunny Method homepage"
      src: the-sunny-method-hero.png
    - type: image
      title: "Services page and jump bar"
      src: service-menu.jpg
    - type: image
      title: "Facial visit, step by step"
      src: facial-visit.jpg
    - type: image
      title: "Shop filters"
      src: shop-filters.jpg
    - type: image
      title: "Queen Creek city page"
      src: queen-creek-page.jpg
---

## The brief

The Sunny Method is an aesthetics, permanent makeup, and lash spa in Queen Creek, Arizona. Its website and online store ran on Wix, and clients booked through Mangomint, but the two weren't connected. Book Now links sent visitors to a separate booking page, and messages came in through Wix chat and a third-party contact form. The site was also light on content, which gave search engines and AI answers little to work with.

I rebuilt the site and store on Shopify and connected them to Mangomint, so booking, chat, and shopping now happen on one website. I also wrote most of the content and messaging, including the treatment and city pages, FAQs, and blog posts. The spa is preparing to move to a new location, so the site had to share that news while its business details keep the current address for now.

## Booking built into the site

Mangomint is built for in-person spa work, and it already ran booking, in-spa payments, and appointment reminders. The new site connects to it instead of duplicating it.

Mangomint's script loads from a custom section in the header and puts the booking window and web chat on every page. Horizon's header doesn't accept extra blocks, so a small script places a Book Now button beside the cart and keeps it there after changes in the theme editor. Links to the spa's named booking URL get Mangomint's trigger added, so they open the same window instead of a new page.

Book Now is the main call to action, with tap-to-call second. Mangomint's web chat replaced Wix chat and the contact form, so client messages stay in the same system as appointments. Free consultations book online like any other service. Gift cards moved from Wix to Mangomint, where clients use them at the spa. The chat bubble steps aside while the cart drawer, a modal, or the mobile menu is open, so it never covers the checkout button. The footer newsletter signup uses Shopify's native customer form and feeds Shopify Email.

## Custom sections on Horizon

The theme is Shopify's official Horizon, version 4.5.0. I brought over custom sections from my earlier Horizon work and updated them for this version, clearing the theme check errors and replacing dependencies left over from an older theme.

I converted the header slider, benefits, and footer sections to [theme blocks](https://shopify.dev/docs/storefronts/themes/architecture/blocks), so each title, text, and button can be selected in the theme editor. For the most-used sections, the CSS and JavaScript load once per page instead of once for every copy of the section. I made those changes in small rounds and checked each one with a script that renders the old and new Liquid and compares the resulting styles element by element. The header slider alone was checked across 152 setting combinations.

Horizon only offers a transparent header on the home, product, and collection templates. Inner pages that open with a photo band now get it too. Horizon's core files stay untouched, which keeps future theme updates easier to apply.

![The Services page opens with a photo header and a jump bar to all ten services](service-menu.jpg)

## Treatment pages

The Services menu follows the spa's booking categories. Ten pages cover facials, microneedling, waxing, lash extensions, lash lifts and tints, permanent makeup, Jet Plasma, body sculpting, permanent jewelry, and gift cards.

Each treatment page follows the same order: why the treatment matters, what it can help with, the visit step by step, the options with Book Now buttons, care before and after, and common questions. Prices match the spa's booking menu where it lists them. The care guidance draws on sources such as the American Academy of Dermatology and the FDA, and the copy avoids clinical promises. The microneedling page stays within the cosmetic depth Arizona allows estheticians and sends deeper scarring to a dermatologist.

![The Facials page walks through the visit step by step, next to a client review](facial-visit.jpg)

## Moving the store

I imported all 45 products and their 70 variants from Wix, keeping the Wix URL names so every old product link could redirect to its new page. The product photos came in mixed sizes and formats, so I resized every one to 1200 by 1200 pixels, with a white background and matching padding. Product grids now line up cleanly.

Collections fill automatically from product tags. The Shop menu groups them as Cleanse & Prep, Treat & Protect, homecare kits, and professional lash supplies. Products also carry skin type and skin concern fields that appear as Search & Discovery filters next to availability, price, type, and size. Shipping rates carry over from Wix, local pickup is free, and Shopify handles Arizona sales tax.

![Shop All lists the catalog with filters for availability, price, type, size, skin type, and skin concern](shop-filters.jpg)

## Local search and launch

Six city pages cover Queen Creek, San Tan Valley, Gilbert, Chandler, Mesa, and Florence, each with its own copy and service focus. The five outside Queen Creek say plainly where the studio is and how long the drive takes. The Skin Care & Beauty Advice blog filters posts by category with Shopify's native tag pages and links to products only where they help the advice.

The SEO, AEO, and GEO work gave every product, collection, page, and post its own search title and description. A crawl of the storefront confirmed one main heading per page, correct canonical links, and valid structured data for the business, breadcrumbs, products, articles, and FAQs. Photo headers and inset images now load as responsive images with descriptive text instead of CSS backgrounds. The upcoming move appears on the homepage and in the FAQs, so search engines and AI answers can pick it up before the new spa opens.

For launch, I redirected the old Wix pages, products, and form links, and imported the customer list without opting anyone into marketing. I moved the domain's DNS from Wix to GoDaddy, where the domain is registered, pointed it at Shopify, kept the existing email records, and added SPF and DMARC records. The setup also covers Google Search Console, Google Tag Manager, and GA4, the full-service work a small business usually has to hire an agency for.

![The Queen Creek page leads with the services and studio details local clients look for](queen-creek-page.jpg)

[Visit The Sunny Method](https://thesunnymethod.com/)
