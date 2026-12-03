# Why PAWORA Headless Storefront — Project Advantages

Built with **React 19 (Vite 6)**, **strict TypeScript**, **Tailwind CSS v4**, **Vercel Speed Insights & Web Analytics**, and a **Shopify Storefront GraphQL-ready data layer**, this storefront replaces heavy, app-bloated Shopify themes with a fast, conversion-focused web application.

---

## 1. "No-App" Conversion Optimization (CRO) Built In
Traditional Shopify stores often install 4–6 paid monthly apps for cart drawers, free shipping bars, upsells, bundles, and mobile sticky bars—adding \$60–\$150+/month in recurring fees and slowing down Core Web Vitals. PAWORA includes all of these natively:

- **Slide-Out Cart Drawer (`localStorage` + React Context)** — Instant `+` / `-` / remove controls, live subtotal & savings calculation, and automatic 2-pack bundle downgrade protection if quantity drops below 2.
- **Dynamic Free Shipping Progress Bar** — Live-calculates remaining spend toward the ₹999 threshold and switches to an animated unlocked celebration state once met.
- **1-Click In-Cart Upsell Card** — Adds complementary pet treats/teasers directly into the cart without closing the drawer.
- **High-Converting Bundle & Subscription Selector** — *Buy 1 (Standard)*, *Buy 2 & Save 15% (Most Popular)*, and *Subscribe & Save 20%* (with 30-day / 60-day delivery cadence).
- **Interactive Size & Flavor Variant Swatches** — Real-time updates to price, compare-at discount, stock badge, SKU, and hero gallery image.
- **Mobile Sticky Add-to-Cart Bar** — Powered by `IntersectionObserver` + scroll boundary sync so mobile shoppers always have a one-tap checkout CTA when scrolling past the main Buy Box.

---

## 2. Performance, Zero-CLS & Vercel Speed Insights
- **Compact Production Build (`vite build`)**:
  - `dist/index.html`: **0.72 kB** gzip
  - `dist/assets/*.css`: **8.36 kB** gzip
  - `dist/assets/vendor-*.js`: **7.93 kB** gzip
  - `dist/assets/index-*.js`: **98.02 kB** gzip
- **Zero Cumulative Layout Shift (CLS)**: Explicit `width`, `height`, and `aspect-square` / `aspect-[4/3]` containers across every product image, thumbnail, upsell card, and cart line item.
- **Smart Loading Priority**: Above-the-fold hero and PDP gallery thumbnails use `loading="eager"` (`fetchPriority="high"` on the hero), while below-the-fold catalog cards, cart items, upsells, and footer branding use `loading="lazy"` + `decoding="async"`.
- **GPU-Only Animations**: Smooth entrance fades, button shine sweeps, floating accents, and `IntersectionObserver` scroll reveals animate `transform` and `opacity` only, with `prefers-reduced-motion` accessibility support.
- **Built-in Telemetry & Edge Caching**: Pre-configured with route-aware `@vercel/speed-insights` and `@vercel/analytics` plus immutable `/assets/*` caching in `vercel.json`.

---

## 3. Shopify Storefront API Ready & Strict Type Safety
- **GraphQL-Shaped Data Layer (`src/data/products.ts` & `src/types/shopify.ts`)**: Structured using Shopify Storefront `edges`/`node`, `MoneyV2`, `compareAtPrice`, `selectedOptions`, `metafields`, and a reference `STOREFRONT_COLLECTION_QUERY` so live Storefront API integration drops straight in.
- **Strict TypeScript (`strict: true`, zero `any`)**: Validated with `tsc --noEmit` alongside runtime type guards when reading `localStorage` in `CartContext` and `AuthContext`.
- **Resilience Built In**: Wrapped in a React `ErrorBoundary` with `SafeImage` fallbacks so broken external image URLs never render blank frames.

---

## 4. Complete Multi-Page Storefront + Customer Accounts
- **Zero-Reload Client-Side Routing**: `/` (Home), `/collections/:category` (Shop All, Dog Toys, Cat Toys, Heavy Chewers, IQ Puzzles, Active Chasers, Snuffle Mats), `/products/:handle` (Product Pages), `/pages/science` (Vet Science), `/pages/contact` (Order Tracker & Support), `/policies/shipping`, `/policies/returns`, and `/account`.
- **Customer Sign Up, Login & Member Portal**: Modal Sign In / Create Account with Pet Name & Dog/Cat preferences, demo member quick-fill, and `/account` portal displaying saved pet profiles and recorded orders.

---

## Real Storefront Views (Desktop & Mobile)

All screenshots below are stored in [`docs/screenshots/`](docs/screenshots/).

### Desktop Views (`1440 × 900`)

#### Home Page
![PAWORA Desktop Home](docs/screenshots/desktop-home.png)

#### Product Detail Page (Variant Swatches & Bundle Selector)
![PAWORA Desktop Product Page](docs/screenshots/desktop-pdp.png)

#### Slide-Out Cart Drawer (Unlocked Free Shipping & 1-Click Upsell)
![PAWORA Desktop Cart Drawer](docs/screenshots/desktop-cart-drawer.png)

#### Customer Sign In / Create Account Modal
![PAWORA Desktop Auth Modal](docs/screenshots/desktop-auth-modal.png)

---

### Mobile Views (`390 × 844`)

| Mobile Home Page | Mobile Product Page | Mobile Sticky Add-to-Cart Bar |
| :---: | :---: | :---: |
| ![PAWORA Mobile Home](docs/screenshots/mobile-home.png) | ![PAWORA Mobile PDP](docs/screenshots/mobile-pdp.png) | ![PAWORA Mobile Sticky ATC](docs/screenshots/mobile-sticky-atc.png) |
