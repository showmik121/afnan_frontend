# Working on this repo

- Stack: React 18 + Vite 5 + React Router 6, plain CSS (`client/src/styles/global.css`).
- Monorepo (npm workspaces): `client/` is the React site, `server/` is the API (Express locally, a Netlify function in production), `supabase/` holds the database schema.
- Product data, prices, company info: `client/src/data/products.js`.
- After every change: run `npm test` and `npm run build` to make sure tests pass and it compiles, then commit and push to `main` on GitHub.
  - From a cloud session (no computer needed): edit this clone directly and `git push origin main`.
  - From the Windows computer (D:\afnanf_frontend): `git pull` first, then
    `powershell -ExecutionPolicy Bypass -File scripts/push.ps1 "<short message>"`.
- Keep the site responsive down to 390 px width.

## Backend and admin work

These rules override the "commit and push to `main`" step above.

- Work on a feature branch. Push to `main` only after I confirm, because `main` deploys to the live Netlify site.
- Every database change is a new numbered SQL file in `supabase/migrations/`. Never edit an applied one.
- Secret keys live only in server environment variables. Never in client code, git or chat.
- Every new table has Row Level Security enabled and explicit grants.
- Every API route validates input and has tests, including unauthenticated and non-admin cases.
- Do not invent business data (prices, phone numbers, certificates). Ask me.
