# Working on this repo

- Stack: React 18 + Vite 5 + React Router 6, plain CSS (`src/styles/global.css`).
- Product data, prices, company info: `src/data/products.js`.
- After every change: run `npm test` and `npm run build` to make sure tests pass and it compiles, then commit and push to `main` on GitHub.
  - From a cloud session (no computer needed): edit this clone directly and `git push origin main`.
  - From the Windows computer (D:\afnanf_frontend): `git pull` first, then
    `powershell -ExecutionPolicy Bypass -File scripts/push.ps1 "<short message>"`.
- Keep the site responsive down to 390 px width.
