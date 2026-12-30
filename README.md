<div align="center">

# 🛍️ Bazarly

### Everyday, elevated.

A bright, modern storefront for everyday essentials. Built with React, TypeScript and Vite. Fast, friendly on phones and desktops, and needs no backend to try.

[![Live demo](https://img.shields.io/badge/%E2%96%B6%20LIVE%20DEMO-bazarly--ecom.vercel.app-e8531a?style=for-the-badge)](https://bazarly-ecom.vercel.app/)

[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![No backend](https://img.shields.io/badge/backend-none-1d6b48?style=flat-square)](#frontend-demo)
[![Deploy](https://img.shields.io/badge/deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://bazarly-ecom.vercel.app/)

**[🚀 Open the live store](https://bazarly-ecom.vercel.app/)** · **[⭐ Star the repo](https://github.com/mayur-web9/bazarly)**

</div>

---

## ✨ Why Bazarly

Bazarly is a small-batch bazaar for the things you use every day. This repo is its storefront: a full shopping flow from search to a demo order, built with clean, strict, hand-written code. No UI kit. No server. No secrets.

Open the [live demo](https://bazarly-ecom.vercel.app/) and try it in one click. Add items to the bag, save a few favourites, apply filters, and finish a demo checkout.

## 🎯 Highlights

| | Feature | What it does |
| --- | --- | --- |
| 🔎 | **Search, filter and sort** | Word search, category chips, price bands and five sort orders. All of them work together. |
| 👀 | **Quick view pop-up** | Big photo, details, rating, quantity stepper and Add to bag. Turns into a bottom sheet on phones. |
| 🛍️ | **Bag drawer** | Live totals, savings, a free-delivery progress bar (free from ₹499) and quantity stepping. |
| 🧾 | **Demo checkout** | Address form with live validation, a clear order summary, and a demo-only Place order step. Shows a demo order number and clears the bag. No payment is asked or taken. |
| ❤️ | **Wishlist** | Save items from any card or from quick view. Saved items live in a drawer with a header count. Move them to the bag in one tap. |
| 💀 | **Skeleton loading** | Shimmer cards on first load, then real products fade in. |
| 🎞️ | **Smooth motion** | Reveal on scroll, an offer marquee, a soft hero glow, button shine and a heart pop. Motion turns off for users who prefer reduced motion. |
| 📱 | **Built for small screens** | Fixed bottom bar on phones, sticky header, scrollable price chips and no sideways scroll. |
| ♿ | **Accessible by default** | Skip link, labelled controls, `aria-pressed` toggles, live regions for counts and toasts, focus return on close, and Escape to close dialogs. |

## 🧰 Tech stack

| Part | Choice |
| --- | --- |
| UI | React 19 |
| Language | TypeScript (strict) |
| Build tool | Vite 8 |
| Icons | lucide-react |
| Styles | Hand-written CSS with custom properties (no UI kit) |
| State | React Context + `localStorage` |
| Hosting | Vercel |

## 🚀 Getting started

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

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## 🧭 Features in detail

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

### Checkout (demo)

The Checkout button in the bag opens the checkout screen.

- **Address form** asks for full name, mobile number, street address, PIN code, city and state.
- **Validation** checks each field on submit. Bad fields get a short message, and focus moves to the first bad field. Messages update as you type.
- **Order summary** shows each item, subtotal, delivery and total.
- **Place order** is demo only. It asks for no payment details. It shows a demo order number, the address and the items, then clears the bag.

Address rules live in [`src/lib/checkout.ts`](src/lib/checkout.ts).

### Bag and wishlist storage

Both lists survive a page reload. Data is validated on load, and unknown or broken entries are dropped.

| Store | Key |
| --- | --- |
| Bag | `bazarly-cart-v1` |
| Wishlist | `bazarly-wishlist-v1` |

Both drawers lock page scroll, close on Escape or overlay click, move focus inside on open, and return focus to the opener on close. The checkout screen uses the same dialog hook, [`src/hooks/useModal.ts`](src/hooks/useModal.ts).

### Frontend demo

This project has no server, accounts, database or payment gateway. Checkout is a demo: it asks for a delivery address, shows an order summary, and shows a demo order number. No payment is asked or taken, and no order is sent anywhere. All images are stored locally in `public/img`.

## 📁 Project structure

```
dukaan/
├── public/img/              product and hero photos
├── src/
│   ├── components/          Header, Hero, Marquee, Categories, Perks,
│   │                        ProductGrid, ProductCard, QuickView, CartDrawer,
│   │                        Checkout, WishlistDrawer, WishButton, BottomNav,
│   │                        Footer, Toast
│   ├── context/             CartContext, WishlistContext, ToastContext
│   ├── data/products.ts     catalog, categories, search helper
│   ├── hooks/               useModal, useInitialLoading, useRevealOnScroll
│   ├── lib/                 catalog.ts (sort + price bands), checkout.ts (address
│   │                        checks), format.ts (INR)
│   ├── App.tsx              page state: search, category, price band, sort
│   ├── types.ts             shared types
│   └── styles.css           all styling, responsive rules and keyframes
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🧼 Code quality notes

- **Strict TypeScript.** No `any` in app code. Shared types live in `src/types.ts`.
- **Small, focused pieces.** Reusable UI such as `WishButton`, and shared logic such as `useModal`, avoid repeats.
- **Errors are logged, not hidden.** Storage reads and writes catch failures and warn in the console, then fall back to safe values.
- **Performance.** Filtering and sorting are memoized with `useMemo`. Product photos are lazy-loaded with fixed width and height. Context values are memoized so cards do not re-render needlessly.
- **No secrets.** The project reads no API keys or credentials. `.env` files are ignored.

## 📝 Notes and limits

- Prices are in Indian Rupees (INR) and shown with the `en-IN` number format.
- The first-load skeleton uses a short timed delay, because the catalog is bundled locally. A real backend would replace it with a request state.
- Cart and wishlist data stays in this browser only. There is no sync between devices.
- Vercel serves the production build from `main`. Each new push to `main` deploys again.

## 🌐 Live site

**https://bazarly-ecom.vercel.app/**

## 👤 Author

Built by [mayur-web9](https://github.com/mayur-web9).

If Bazarly made you smile, give the repo a ⭐.
