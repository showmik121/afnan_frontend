# Working on this repo

- Stack: React 18 + Vite 5 + React Router 6, plain CSS (`src/styles/global.css`).
- This repository is the website only. The API and database live in zahid17662/affan_food_backend_.
- Product data, prices, company info (the fallback when the API is unreachable): `src/data/products.js`.
- Calls to the API go through `src/data/apiUrl.js`.
- After every change: run `npm test` and `npm run build`.
- Work on a feature branch. Push to `main` only after the owner confirms, because `main` deploys to the live Netlify site.
- Secret keys never appear in this repository; they belong to the API.
- Do not invent business data (prices, phone numbers, certificates). Ask the owner.
- Keep the site responsive down to 390 px width.
