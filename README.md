# Westwood Farmacy: website redesign preview

A redesign preview for The Farmacy Westwood, the female-owned dispensary at 1035 Gayley Ave in Westwood Village, Los Angeles. The structure follows The Travel Agency, with education and local search pages inspired by RISE (structure only: none of their text, images or branding).

**Preview:** https://sgen-sites.github.io/westwood-preview/ (589 pages, every page is `noindex`)

| Start here | Link |
|---|---|
| Home | https://sgen-sites.github.io/westwood-preview/ |
| Full menu, 418 products | https://sgen-sites.github.io/westwood-preview/menu/ |
| Vape carts, with products on the page | https://sgen-sites.github.io/westwood-preview/vapes/carts/ |
| Deals by day of the week | https://sgen-sites.github.io/westwood-preview/deals/ |
| The live cart | https://sgen-sites.github.io/westwood-preview/order-online/ |
| Visit, with a map of the Village | https://sgen-sites.github.io/westwood-preview/visit/ |

## What is live and what is a demo

- **Live ordering:** every Order button opens that product in the store's own Meadow cart, on `/order-online/`. It is the real cart. Please don't send test orders.
- **Snapshot:** the menu pages hold a copy of the store's feed from December 2, 2026. Prices and stock in the cart are always today's. In production the menu pages would read the live feed.
- **Text sign-up, phone, maps and Instagram** open the store's real channels.

## Content

- All text of the current website is kept, at the same addresses where possible. Five retired addresses forward to their new page.
- New pages use facts from the store's website and live feed, the State of California, the Daily Bruin, the Library of Congress and OpenStreetMap.
- Store photos are the store's own. Archive photos of Westwood Village are from the Library of Congress (John Margolies, Carol M. Highsmith). Map data © OpenStreetMap contributors, ODbL.
- Other scenes and objects are generated. They never stand in for the shop, its staff or its customers.

## Technology

Static pages with no framework and no third-party scripts, except the store's cart on `/order-online/`. Fonts are Big Shoulders and Hanken Grotesk (SIL Open Font License), served from this repository.
