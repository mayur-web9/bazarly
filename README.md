# Bazarly

**Everyday, elevated.** A bright, modern storefront for everyday essentials. Bazarly is a frontend-only ecommerce homepage built with React and TypeScript. It is fast, works on phones and desktops, and needs no backend to try.

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![No backend](https://img.shields.io/badge/backend-none-1d6b48)

## Highlights

- **Product shelf with real filters.** Search by word, filter by category and price band, and sort by price, rating or discount. All of them work together.
- **Quick view pop-up.** Open any product for a bigger photo, full details, rating, quantity control and Add to bag. It turns into a bottom sheet on phones.
- **Bag drawer.** Live totals, savings, a free-delivery progress bar (free from ₹499), quantity stepping and a demo checkout note.
- **Wishlist.** A heart on every product card and in quick view. Saved items live in a drawer, keep a header count, and can move to the bag in one tap.
- **Skeleton loading.** The shelf shows grey shimmer cards on first load, then fades in real products.
- **Smooth motion.** Reveal on scroll, a scrolling offer strip, a soft hero glow, button shine and a heart pop. Motion turns off for users who prefer reduced motion.
- **Made for small screens.** A fixed bottom bar on phones, a sticky header, a scrollable price-chip row, and no sideways scroll.
- **Accessible by default.** Skip link, labelled controls, `aria-pressed` toggles, live regions for counts and toasts, focus return when dialogs close, and keyboard close with Escape.

## Tech stack

| Part | Choice |
| --- | --- |
| UI | React 19 |
| Language | TypeScript (strict) |
| Build tool | Vite 8 |
| Icons | lucide-react |
| Styles | Hand-written CSS with custom properties (no UI kit) |
| State | React Context + `localStorage` |

## Getting started

You need Node.js 20 or newer.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check and build for production
npm run build

# preview the production build
npm run preview
```

## Features in detail

### Product shelf

The catalog holds 13 products across 6 categories, stored in [`src/data/products.ts`](src/data/products.ts).

- **Search** matches each word across the name, short description and category name. A trailing plural "s" is allowed, so `mugs` finds the mug.
- **Category chips** filter the shelf.
- **Price bands** cover All prices, Under ₹1,000, ₹1,000 – ₹2,500, ₹2,500 – ₹6,000 and Over ₹6,000.
- **Sort** offers Featured, Price: low to high, Price: high to low, Top rated and Biggest discount.
- When nothing matches, a clear empty state offers **Reset filters**.

Filter and sort logic lives in [`src/lib/catalog.ts`](src/lib/catalog.ts).

### Quick view

Tap a product photo or name to open the pop-up. It shows the category, rating and review count, description, price with discount, delivery and return facts, a quantity stepper, and the total price on the Add to bag button. It also shows how many of the item are already in the bag. At the bag limit, the button turns off.

### Bag and wishlist storage

Both lists survive a page reload. Data is validated on load, and unknown or broken entries are dropped.

| Store | Key |
| --- | --- |
| Bag | `bazarly-cart-v1` |
| Wishlist | `bazarly-wishlist-v1` |

Both drawers lock page scroll, close on Escape or overlay click, move focus inside on open, and return focus to the opener on close. They share one dialog hook, [`src/hooks/useModal.ts`](src/hooks/useModal.ts).

### Frontend demo

This project has no server, accounts, database or payment gateway. The Checkout button shows a short note that no payment was started. All images are stored locally in `public/img`.

## Project structure

```
dukaan/
├── public/img/              product and hero photos
├── src/
│   ├── components/          Header, Hero, Marquee, Categories, Perks,
│   │                        ProductGrid, ProductCard, QuickView, CartDrawer,
│   │                        WishlistDrawer, WishButton, BottomNav, Footer, Toast
│   ├── context/             CartContext, WishlistContext, ToastContext
│   ├── data/products.ts     catalog, categories, search helper
│   ├── hooks/               useModal, useInitialLoading, useRevealOnScroll
│   ├── lib/                 catalog.ts (sort + price bands), format.ts (INR)
│   ├── App.tsx              page state: search, category, price band, sort
│   ├── types.ts             shared types
│   └── styles.css           all styling, responsive rules and keyframes
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Code quality notes

- **Strict TypeScript.** No `any` in app code. Shared types live in `src/types.ts`.
- **Small, focused pieces.** Reusable UI such as `WishButton`, and shared logic such as `useModal`, avoid repeats.
- **Errors are logged, not hidden.** Storage reads and writes catch failures and warn in the console, then fall back to safe values.
- **Performance.** Filtering and sorting are memoized with `useMemo`. Product photos are lazy-loaded with fixed width and height. Context values are memoized so cards do not re-render needlessly.
- **No secrets.** The project reads no API keys or credentials. `.env` files are ignored.

## Notes and limits

- Prices are in Indian Rupees (INR) and shown with the `en-IN` number format.
- The first-load skeleton uses a short timed delay, because the catalog is bundled locally. A real backend would replace it with a request state.
- Cart and wishlist data stays in this browser only. There is no sync between devices.

## Author

Built by [mayur-web9](https://github.com/mayur-web9).
