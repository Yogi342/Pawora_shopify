# PAWORA — Headless Shopify Pet Enrichment Storefront

A headless Shopify Hydrogen-inspired e-commerce storefront built with **React (Vite)**, **strict TypeScript**, and **Tailwind CSS**, ready for **Vercel** deployment.

## Tech Stack
- **Framework:** React 19 + Vite 6
- **Language:** TypeScript (`strict: true`, zero `any`)
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react` + official PAWORA SVG/PNG brand assets
- **Data Layer:** Shopify Storefront GraphQL-shaped catalog (`src/data/products.ts`)
- **Observability:** `@vercel/speed-insights` + `@vercel/analytics` (route-aware Core Web Vitals & traffic)

## Key CRO Features
- **Slide-Out Cart Drawer** (`React Context` + `localStorage` persistence)
  - Dynamic Free Shipping Progress Bar (live remaining amount + unlocked celebration)
  - Instant quantity steppers (`+` / `-` / remove) and live subtotal/savings
  - 1-Click In-Cart Upsell Card (adds complementary treats/toys without closing the drawer)
- **High-Converting Product Page (PDP)**
  - Interactive Size & Flavor variant swatches updating active price and SKU
  - Bundle & Subscribe Selector: *Buy 1 (Standard)*, *Buy 2 & Save 15% (Most Popular)*, and *Subscribe & Save 20%*
  - Compact Trust Strip + collapsible Accordions (*Details*, *Ingredients*, *Shipping*)
- **Mobile Sticky Add-to-Cart Bar** powered by `IntersectionObserver`
- **Multi-Page Storefront Routing:** `/`, `/collections/:category`, `/products/:handle`, `/pages/science`, `/pages/contact`, `/policies/shipping`, `/policies/returns`

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Typecheck
```bash
npm run typecheck
npm run build
```
