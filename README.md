# Affan Food & Beverage — Frontend

E-commerce frontend for **Affan Food & Beverage** (আফফান ফুড এন্ড বেভারেজ), Tengra, Sreepur, Gazipur — makers of
**Tension** Kulfi Tea, **Kara** Milk Tea, **Fu** Coffee 3 in 1 and **C** Orange / Mango drink premixes.

Built with **React 18 + Vite 5 + React Router 6**. No UI framework — hand-written CSS in `src/styles/global.css`.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero carousel, brands, why Affan, how to make, dealer banner, mission & vision, FAQ |
| `/about` | Our company |
| `/about/mission-vision` | Mission & vision |
| `/about/quality` | Quality & safety |
| `/brands` | All brands |
| `/product/:id(/:size)` | Product details (EN + BN ingredients, size guide) |
| `/shop`, `/shop/:filter` | Shop with filters (tea, coffee, drink, bulk) |
| `/cart` | Cart |
| `/checkout` | Checkout — COD, bKash, Nagad |
| `/order/:orderNo` | Order confirmation |
| `/wholesale` | Wholesale & dealer enquiry |
| `/contact` | Contact |
| `/faq` | FAQ |

Brand logo files are in `public/brand/` (made from the client's logo). Colours in `src/styles/global.css` come from the logo:
navy `#1F3346`, red `#C8283A`, orange `#EF9F4E`, teal `#2F8F7F`.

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
  components/            # Header (dropdown nav), Footer, PageHero, Blocks, Bouquet, ProductCard, CartDrawer, EnquiryForm, Icons
  pages/                 # one file per route (see table above)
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
