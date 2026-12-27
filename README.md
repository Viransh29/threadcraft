# THREADCRAFT 

A craft-led menswear e-commerce frontend focused on hand embroidery, machine embroidery, and considered plain essentials which is a React-based storefront concept that presents embroidery as the central part of the shopping experience. It combines editorial product imagery, garment construction details, product variants, interactive shopping components, and motion inspired by tailoring and needlework.

## Overview

The storefront is designed for men's shirts and T-shirts across three product ranges:

- **Hand Embroidery** - garments featuring artisan-led, hand-worked motifs and stitch details.
- **Machine Embroidery** - garments with digitally prepared, precision machine embroidery.
- **Plain Essentials** - unembellished core garments with an emphasis on fabric, fit, and construction details.

The interface is built around a warm atelier-inspired visual identity. Linen and ivory surfaces, deep ink and indigo tones, terracotta accents, sage green, and brass details support the brand's craft-focused positioning.

## Features

### Storefront and navigation
- Homepage with an editorial hero, craft-range introductions, featured products, process storytelling, and brand standards.
- Product listing page with category and silhouette filtering.
- Individual product detail pages with image galleries and product-specific information.
- Client-side URL routing for the home page, product listing, and individual product routes.
- Browser back/forward navigation support.

### Product discovery and details
- Product cards with product imagery, pricing, badges, and quick actions.
- Product-specific colour galleries and variant imagery.
- Product image gallery with alternate views.
- Touch swipe support for browsing product images.
- Pointer-based macro inspection / zoom interaction.
- Product options for colour, thread (where available), and size.
- Size guide modal.
- Garment dossier with material, construction, fit, embroidery, and wash-care information.
- Product story and review sections, including rating summaries and review cards.
- Related product recommendations.

### Shopping interactions
- Add-to-cart functionality with selected product options and quantity.
- Cart drawer with quantity updates, item removal, subtotal calculation, and discount-aware pricing.
- Animated product-to-cart flight effect when an item is added from a product source.
- Add-to-cart confirmation toast.
- Express Buy modal that lets shoppers select options and move the item into the cart.
- Wishlist drawer with add/remove actions.
- Wishlist persistence in browser `localStorage`.
- Cart and wishlist count indicators in the navigation.
- Interactive discount sticker that reveals the `THREAD15` code when its seam is pulled / unstitched.

### Loading and interface feedback
- Branded embroidery preloader with a progress-style craft animation.
- Linen-themed skeleton loading components.
- Animated navigation and shopping feedback.
- Responsive layouts and mobile-oriented interactions.

## Animation and Motion Reference

The animations are part of the brand language: they reference thread, needles, fabric, stitching, garment movement, and the tactile nature of an atelier. The names below describe the implemented effects and their purpose.

| Animation / effect | Where it appears | Purpose |
|---|---|---|
| **Embroidery Preloader / Stitch Reveal** | Initial page load | Draws and reveals the brand emblem and wordmark with needle, thread, and progress-style motion before showing the storefront. |
| **Hero Image Reveal** | Homepage hero | Starts the hero image slightly enlarged and eases it into its resting scale, creating a calm editorial entrance. |
| **Hero Content Fade-Up** | Homepage hero text and calls to action | Fades content in while moving it upward, establishing a clear reading order. |
| **Scroll-Reveal / Staggered Entrance** | Homepage sections, product cards, footer, product story | Reveals content as it enters the viewport; staggered timing gives grouped content a deliberate rhythm. |
| **Card Lift** | Product and craft-range cards | Slight upward movement on hover helps communicate that cards are interactive. |
| **Image / Button Hover Scale** | Product cards and action buttons | Small scale changes provide tactile hover feedback without overpowering product imagery. |
| **Product Image Transition** | Product detail gallery | Fades and scales the selected image into view when the gallery image changes. |
| **Macro Pinch / Zoom View** | Product detail page | Opens a closer inspection experience so shoppers can examine embroidery and fabric details. |
| **Cart Flight** | Add-to-cart interaction | Animates a product thumbnail from its source position toward the navigation bag to make the add action visible. |
| **Cart / Wishlist Drawer Slide-In** | Cart and wishlist panels | Slides the side drawer into view while fading in the backdrop, keeping shopping context visible. |
| **Modal Fade-and-Scale** | Express Buy, size guide, macro view, and other modal surfaces | Fades in the overlay and scales the modal into place for a softer transition. |
| **Cart Toast Spring Entrance** | Cart confirmation | Uses a spring-style entrance to confirm that an item has been added. |
| **Navigation Count Pulse** | Cart and wishlist indicators | Briefly scales the count indicator to draw attention to an updated item count. |
| **Ticker Loop** | Mobile navigation / announcement strip | Moves repeated text continuously to create a lightweight editorial marquee. |
| **Rolling Number** | Animated numeric displays | Moves digit columns vertically to make changing numbers feel like a mechanical counter. |
| **Scroll Stitch Thread** | Page edge / scroll decoration | Uses scroll progress to move a decorative stitched thread and needle, connecting page movement to the craft theme. |
| **Sticker Unstitch Interaction** | Discount sticker | Lets the visitor pull a needle / seam interaction to reveal the promotional code. |
| **Spool Spin** | Craft iconography | Rotates a thread spool to suggest active textile work. |
| **Needle Float** | Craft iconography | Gives the needle a small floating and rotating motion to keep the craft illustration alive. |
| **Hanger Sway** | Garment / hanger iconography | Gently swings the hanger to suggest a hanging garment. |
| **Stitch Trace** | Skeleton and decorative stitch elements | Moves a dashed stroke along a path to imitate a stitch being drawn. |
| **Knot Pop** | Small success / confirmation detail | Uses a quick overshoot scale to make a completed action feel tactile. |
| **Stitch Shimmer** | Linen and atelier skeleton loaders | Moves a soft gradient across placeholder surfaces while content is loading. |
| **Atelier Aura Drift** | Ambient background | Slowly moves subtle background glows to add depth without competing with content. |
| **Atelier Motif Drift** | Decorative background motifs | Slowly rotates and scales craft motifs to reinforce the textile identity. |
| **Animated Craft Icon Details** | Craft icons and interface illustrations | Uses path drawing, dash movement, gentle translation, and rotation for thread-inspired micro-interactions. |

### Motion implementation

- **Framer Motion** is used for component transitions, entrance effects, hover states, drawers, and modal motion.
- **CSS keyframes** in `src/index.css` implement repeating decorative effects such as spool rotation, hanger sway, ticker movement, shimmer, and stitch tracing.
- **SVG animation and DOM-driven motion** are used in selected craft illustrations, the preloader, and the scroll-thread effect.
- The motion system prioritizes short, purposeful feedback and slow ambient movement rather than constant high-intensity animation.

## Technology Stack

| Technology | Role |
|---|---|
| React 19 | Component-based user interface |
| Vite 6 | Development server and production build tooling |
| Tailwind CSS 4 | Utility-first styling |
| `@tailwindcss/vite` | Tailwind CSS integration with Vite |
| Framer Motion 15 | React animation and transition system |
| Lucide React | Interface icons |
| JavaScript (ES modules) | Application logic and product interactions |
| CSS | Theme tokens, custom keyframes, and visual effects |
| Browser `localStorage` | Wishlist persistence |

## Project Structure

```text
threadcraft-main/
├── public/
│   ├── _redirects
│   └── images/
│       ├── details/
│       ├── variants/
│       └── ...brand, hero, and product images
├── src/
│   ├── components/
│   │   ├── AnimatedCraftIcons.jsx
│   │   ├── AtelierAmbientBackdrop.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── CartFlightOverlay.jsx
│   │   ├── CraftSkeletons.jsx
│   │   ├── EmbroideryPreloader.jsx
│   │   ├── ExpressBuyModal.jsx
│   │   ├── Footer.jsx
│   │   ├── HomePage.jsx
│   │   ├── MacroPinchModal.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductPage.jsx
│   │   ├── ProductStoryAndReviews.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── RollingNumber.jsx
│   │   ├── ScrollStitchThread.jsx
│   │   ├── SizeGuideModal.jsx
│   │   └── StickerDiscountButton.jsx
│   ├── data/
│   │   ├── products.js
│   │   └── variantManifest.json
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite configuration
```

### Important source files

- `src/App.jsx` — application state, page routing, cart and wishlist coordination, and shared shopping handlers.
- `src/data/products.js` — product content, pricing, product attributes, craft stories, and review data.
- `src/data/variantManifest.json` — product colour-variant image mapping.
- `src/index.css` — design tokens, typography, background utilities, and custom CSS animations.
- `src/components/HomePage.jsx` — homepage sections and brand storytelling.
- `src/components/ProductsPage.jsx` — product listing and filtering.
- `src/components/ProductPage.jsx` — product gallery, variants, size selection, product actions, and detail sections.
- `src/components/CartDrawer.jsx` — cart contents and subtotal interactions.
- `src/components/WishlistDrawer.jsx` — saved product list.
- `src/components/EmbroideryPreloader.jsx` — initial branded loading animation.
- `src/components/ScrollStitchThread.jsx` — scroll-linked decorative stitch and needle.

## Getting Started

### Prerequisites

- Node.js (an active LTS release is recommended).
- npm (included with Node.js).

### Installation

1. Clone the repository or download the project.
2. Open a terminal in the project directory.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL printed by Vite in your browser.

### Production build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Routes

The frontend handles these client-side routes:

| Route | Description |
|---|---|
| `/` | Homepage |
| `/products` | Full product listing |
| `/products?category=hand` | Product listing filtered by category query parameter |
| `/products?category=machine` | Machine-embroidery category |
| `/products?category=plain` | Plain essentials category |
| `/product/:productId` | Individual product detail page, using the product ID as the route segment |

The application uses the browser History API and listens for `popstate` to support back and forward navigation. The included `public/_redirects` file is intended to support history-based routes on compatible static hosting platforms; configure the host to serve `index.html` as the fallback for client-side routes if required.

## Product Data

Product information is stored locally in `src/data/products.js`; colour-specific image paths are associated through `src/data/variantManifest.json`.

The product content includes fields such as:

- Product name, ID, category, and category label.
- Garment type and silhouette.
- Price, optional original price, and product badge.
- Product image gallery.
- Product description and embroidery details.
- Fabric, fit, and wash-care information.
- Available sizes and colours.
- Craft process steps, rating summary, and review content where provided.

To add or update a product, update the product data and provide matching image assets and variant-gallery entries. Ensure that product IDs match the route and variant-manifest keys.

## Design System

The visual system is defined in `src/index.css`.

### Colour palette

| Token | Value | Usage |
|---|---|---|
| Linen | `#fffdf9` | Main background |
| Linen Dark | `#f4efe6` | Secondary warm surface |
| Canvas | `#eae2d3` | Neutral surface and texture |
| Ink | `#16181f` | Primary text |
| Ink Muted | `#525663` | Secondary text |
| Indigo Thread | `#1d263b` | Deep accent |
| Indigo Soft | `#2e3d59` | Supporting dark tone |
| Terracotta | `#d9532f` | Primary craft accent |
| Terracotta Dark | `#b53d1d` | Darker terracotta state |
| Sage | `#2d6a4f` | Natural green accent |
| Sage Soft | `#40916c` | Supporting green |
| Brass | `#dfa837` | Warm highlight |

### Typography

The CSS theme defines these font families:

- **Cormorant Garamond** — serif display typography.
- **Plus Jakarta Sans** — primary sans-serif interface typography.
- **JetBrains Mono** — monospaced technical/detail typography.
- **Space Grotesk** — sticker and selected display details.

Font files are not bundled in the project source shown here; the page's font loading depends on the declarations or external font setup in the HTML/runtime environment.

## Current Scope and Limitations

This repository contains a **frontend implementation**. The reviewed source does not include a backend API, database integration, user authentication, payment gateway, order-management service, inventory service, or shipping integration.

Consequently:

- Product catalogue, product details, and review content are frontend data.
- Cart contents are held in application state and are not shown as persisted between reloads.
- Wishlist IDs are persisted in browser `localStorage`.
- The `THREAD15` interaction reveals a frontend discount state/code; it does not validate a discount with a server.
- Express Buy moves the selected item into the frontend cart; it does not complete a purchase.
- No real payment or order is submitted by the current frontend.
- No server-side stock, price, or customer validation is present.

For a production commerce deployment, connect the frontend to secure backend services for accounts, catalogue and inventory, cart persistence, checkout, payment verification, order creation, shipping, and customer notifications.

## Deployment Notes

The project can be built as a static frontend with:

```bash
npm run build
```

The generated production output is created in Vite's `dist/` directory. Deploy that directory to a static hosting provider that supports single-page application rewrites. Configure direct requests to `/products` and `/product/:productId` to fall back to `index.html`.

The included `_redirects` file may be used by compatible hosting providers. Confirm the rewrite behaviour in the target hosting environment.

## Accessibility and Performance Considerations

- Keep interactive controls keyboard accessible and provide visible focus states.
- Ensure modal and drawer focus handling remains usable with keyboard and screen readers.
- Provide meaningful alternative text for product imagery.
- Respect reduced-motion preferences for users who disable non-essential animation.
- Optimize and appropriately size product and variant images before production deployment.
- Test touch gestures and hover-only interactions on mobile and desktop devices.

## Available npm Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the production frontend |
| `npm run preview` | Serves the production build locally for preview |


**THREADCRAFT — Art in Every Thread** 
