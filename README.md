# Affan Food & Beverage — Frontend

E-commerce frontend for **Affan Food & Beverage** (আফফান ফুড এন্ড বেভারেজ), Tengra, Sreepur, Gazipur — makers of
**Tension** Kulfi Tea, **Kara** Milk Tea, **Fu** Coffee 3 in 1 and **C** Orange / Mango drink premixes.

Built with **React 18 + Vite 5 + React Router 6**. No UI framework — hand-written CSS in `src/styles/global.css`.

## Features (MVP)

- Animated hero slider — colour theme changes per product, 12 g / 14 g / 20 g packs shown as a "bouquet"
- Shop with filters (Tea, Coffee, Drinks, 1 kg packs) — 13 SKUs from real pack artwork
- Product page — size selector, quantity, specs, size guide, ingredients & directions in English and Bangla
- Slide-in cart drawer (saved in `localStorage`), free-delivery progress bar
- Checkout — delivery area, Cash on delivery / bKash / Nagad (transaction ID), Bangladeshi mobile number validation
- Order confirmation page, About (mission & vision), Contact / wholesale dealer form, 404
- Fully responsive (390 px phones → desktop), keyboard and reduced-motion friendly

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview
```

## Project structure

```
src/
  data/products.js       # catalogue, prices, delivery & payment config, company info
  context/CartContext.jsx
  components/            # Header, Footer, Logo, Bouquet, ProductCard, CartDrawer, Toast, Decor, Icons
  pages/                 # Home, Shop, Product, Checkout, OrderSuccess, About, Contact, NotFound
  hooks/                 # useTheme, useReveal
  styles/global.css
public/img/              # pack mockups made from the print proofs
```

## Before going live

- [ ] Replace **sample prices** and delivery charges in `src/data/products.js`
- [ ] Fill in phone, WhatsApp, email, office hours and bKash/Nagad merchant number (`COMPANY` in `products.js`)
- [ ] Approve mission & vision copy with the client
- [ ] Connect checkout and contact forms to the backend API (see `TODO` in `Checkout.jsx` / `Contact.jsx`)
- [ ] Pack print typo: "Reach, Creamy, Refreshing" should be "Rich"

## Deploy

Any static host (Netlify, Vercel, Cloudflare Pages). Because routing is client-side, add an SPA fallback
(all routes → `index.html`). `public/_redirects` is included for Netlify.
