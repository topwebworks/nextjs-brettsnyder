---
title: "Copper State Apparel Co."
seoTitle: "Copper State Apparel: Shopify Website Redesign"
description: "A Shopify storefront rebuilt for B2B branding, with custom Horizon sections, new navigation, collection filters, and local search content."
contentTitle: "Rebuilding the Store Around the Business"
achievementTitle: "Project Takeaways"
technologies:
  - "Shopify"
  - "Horizon"
  - "Liquid"
  - "JavaScript"
  - "Shopify Forms"
  - "Search & Discovery"
category: "E-commerce"
status: "Production"
featured: false
designSystem: true
publishDate: "2026-12-09"
updatedDate: "2026-12-09"
links:
  live: "https://www.copperstateapparelco.com/"
keyAchievements:
  - type: "technical"
    icon: "✓"
    title: "Storefront Rebuild"
    description: "Custom development and content work on an existing Shopify store."
    metrics:
      - "Rebuilt all existing pages and menus around three customer paths."
      - "Created custom sections for Horizon 4.5.0, with reusable blocks and scoped styles."
      - "Organized existing products and configured Shopify Search & Discovery filters."
      - "Set up direct-link merch collections and artwork uploads."
      - "Added seven service pages and six city pages."
      - "Added SEO, AEO, and GEO content, metadata, and structured data."
media:
  items:
    - type: image
      title: "Copper State storefront"
      src: copper-state-apparel-hero.png
    - type: image
      title: "Three customer paths"
      src: customer-paths.jpg
    - type: image
      title: "Service page and navigation"
      src: service-sections.jpg
    - type: image
      title: "School merchandise program"
      src: organization-programs.jpg
    - type: image
      title: "Artwork and inquiry form"
      src: artwork-intake.jpg
---

## The brief

Copper State Apparel Co. creates branded apparel and marketing materials for businesses, schools, and organizations. Customers get help choosing garments, colors, and logo placement. The website needed to make that guidance clear.

The owner asked Top Web Works to clean up and organize an existing Shopify store. The products were in place, but the store had very little written content, so search engines had little to learn about the business. I rebuilt all of the existing pages, added service, program, and city pages as the project expanded, and wrote most of the content and messaging.

## Three ways to start

A business ordering a few shirts, a company putting together a full branding package, and a school arranging spirit wear need different starting points. I organized the homepage around those choices: individual services, Brand Kits, and school and organization merchandise.

I reworked every menu, including the topbar, desktop dropdowns, mobile navigation, and footer. Service dropdowns connect the information pages with their collections, so customers can read the details or go straight to the products. Contact and quote links remain easy to find, while Arizona and Copper State retail sit under a smaller Shop menu.

![Three homepage cards lead to Brand Kits, individual services, and school and nonprofit merchandise](customer-paths.jpg)

## Custom sections on Horizon

I moved the store from Dawn to Shopify's official Horizon theme, then upgraded it to version 4.5.0, the latest official release available at the time.

I tested Shopify's AI block generator, but did not use any of its generated code on the site. I found the output poorly scoped and difficult to reuse reliably. I built my own custom sections.

Horizon uses [theme blocks](https://shopify.dev/docs/storefronts/themes/architecture/blocks) that can be reused across sections and nested inside other blocks. I structured the block settings and presets to fit that system and adjusted the styling to work with Horizon's layout rules. I also tested sections with multiple instances on a page and after changes in the theme editor.

The library includes image-and-text layouts, benefits, FAQs, jump navigation, calls to action, and footer content. Each section can use different copy, images, and settings, so the same components work across service and program pages. The custom code lives in added files, leaving Horizon's core code intact to make future updates easier to handle.

I kept the existing copper, charcoal, and white palette and used the owner's imagery alongside new header and closing images. Text remains editable over the backgrounds. I reworked the mobile layouts, made the content images responsive, and matched the checkout and notification emails to the site's branding.

![The custom t-shirt and hoodie page has a branded header and links to service details, artwork tips, and FAQs](service-sections.jpg)

## Catalog and collection filters

Most of the products were already in Shopify. I reorganized the collections and added products where needed, including the four Brand Kits. The kits became fixed-price products, giving customers complete packages to compare with individual services.

I configured Shopify Search & Discovery filters for product type, size, color, availability, and price. Shoppers can narrow the items in the collection they have opened. I also took products from the store's previous brand off sale so the public catalog matched Copper State.

## School and organization merch

Prospective schools and organizations need to learn about the service. Parents, staff, and members need a direct route to their own group's merchandise.

I built a Schools & Organizations hub and separate pages for schools, nonprofits, and other organizations. These explain the ordering choices, what Copper State provides, and how to start a request.

Group merchandise uses Shopify collections populated by product tags. The collections are shared by direct link and excluded from public navigation and search indexing. The program pages introduce the service, while each group's link takes its shoppers to the relevant merchandise.

![The school program explains ordering options beside two school shirt designs](organization-programs.jpg)

## Artwork and inquiries

The inquiry form needed to bring the job details and artwork together. I rebuilt it with Shopify Forms so customers can explain the job, attach a logo, and ask for logo help in one place. The form handles consent, confirmation messaging, and submission notifications.

Custom products that need artwork also have an upload field, and the file is attached to the order. That gives the owner the files and context needed to review the job and follow up.

![The inquiry form includes contact fields, a project description, an optional logo upload, and a logo-help checkbox](artwork-intake.jpg)

## Service pages and local search

I built seven service pages to answer the questions that come up before a custom order, including the options, ordering process, and artwork requirements. They cover t-shirts and hoodies, polos, hats, business cards, stickers, banners and signage, and logo and branding services.

Six city pages cover Mesa, Phoenix, Tempe, Scottsdale, Chandler, and Gilbert. Each has its own copy and service examples. The Mesa page focuses on contractors and crews, while the Phoenix page connects vendor apparel and printed materials with the Vendor Booth Kit.

I revised page titles, search descriptions, headings, internal links, and image descriptions as part of the SEO, AEO, and GEO work. FAQs give customers direct answers, and business, service, and breadcrumb structured data help search engines understand what the business offers and how the pages fit together.

[Visit Copper State Apparel Co.](https://www.copperstateapparelco.com/)
