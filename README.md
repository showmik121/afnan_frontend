# Affan Food & Beverage — Frontend

E-commerce frontend for **Affan Food & Beverage** (আফফান ফুড এন্ড বেভারেজ), Tengra, Sreepur, Gazipur — makers of
**Tension** Kulfi Tea, **Kara** Milk Tea, **Fu** Coffee 3 in 1 and **C** Orange / Mango drink premixes.

Built with **React 18 + Vite 5 + React Router 6**. No UI framework — hand-written CSS in `client/src/styles/global.css`.

## Pages

| Route | Page |
| --- | --- |
| `/` | One-page scrolling site: Home, Our story, Products (details), Mission & vision, How to make, Wholesale, FAQ, Contact |

Section anchors: `/#home`, `/#story`, `/#products`, `/#mission`, `/#how`, `/#wholesale`, `/#faq`, `/#contact`.
There is no cart or checkout — visitors enquire through the contact and dealer forms.
All images are local: real pack photos in `client/public/img`, the hero art (`hero-bg.webp`, `hero-ring.webp`) and the logo in `client/public/brand`. No external image hosts.

Old URLs (`/shop`, `/about`, `/cart`, `/wholesale`, `/faq`, …) redirect to the matching section.

Brand logo files are in `client/public/brand/` (made from the client's logo). Colours in `client/src/styles/global.css` come from the logo:
navy `#1F3346`, red `#C8283A`, orange `#EF9F4E`, teal `#2F8F7F`.

## Getting started

```bash
npm install
npm run dev       # client on http://localhost:5173, API on http://localhost:3001
npm test          # client and server tests
npm run build     # production build in client/dist/
```

## Project structure

```
client/              # React site (Vite)
  src/components, pages, data, hooks, styles, test
  public/            # images, fonts, logo
server/              # API
  src/enquiries.js   # validation and saving, shared by both entry points
  src/app.js         # Express app
  src/index.js       # local / Node host entry point
  netlify/functions/ # production entry point on Netlify
supabase/migrations/ # database changes, run in order in the Supabase SQL Editor
netlify.toml         # build and hosting settings
```

## API

`POST /api/contact` and `POST /api/dealer` take JSON and save it to Supabase. Errors look like
`{ "error": { "code", "message", "field" } }`. One IP may send 5 requests a minute (Netlify only).

## Admin

`/admin` uses Supabase Auth. There is no sign-up page: create the user in the Supabase dashboard, then add
them to `admin_users`. Admin routes (`/api/admin/*`) need that user's token.

The inbox (new, contacted, closed, spam; notes; CSV export) needs migration `0005`. Messages are never
deleted from the app: mark them as spam.

Products and prices are managed in `/admin` once migrations `0006` and `0007` have run. `products.js` stays as
the fallback the site shows if the database cannot be reached. The seeded prices are samples.

Contact details, About, founder, journey and certificates are edited in `/admin` → Company once migrations
`0008` and `0009` have run. Empty contact fields are hidden on the site.

The server needs `SUPABASE_SECRET_KEY`: set it in Netlify, and in `server/.env` for local runs.

## Before going live

- [ ] Replace **sample prices** and delivery charges in `client/src/data/products.js`
- [ ] Fill in phone, WhatsApp, email, office hours and bKash/Nagad merchant number (`COMPANY` in `products.js`)
- [ ] Approve mission & vision copy with the client
- [ ] Pack print typo: "Reach, Creamy, Refreshing" should be "Rich"

## Deploy

Netlify, configured by `netlify.toml`: it builds `client/` and runs the API as a function.
