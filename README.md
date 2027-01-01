# Affan Food & Beverage: website

React 18, Vite 5 and React Router 6. The API and database are in
[zahid17662/affan_food_backend_](https://github.com/zahid17662/affan_food_backend_).

```bash
npm install
npm run dev     # http://localhost:5173, forwards /api to http://localhost:3001
npm test
npm run build
```

Start the API from its own folder at the same time. Without it the site shows the details
bundled in `src/data/products.js`, and the forms cannot send.

## Deploy (Netlify)

1. Deploy the API first.
2. Set `VITE_API_URL` to the API's address in this site's environment variables.
3. Deploy. The API's `ALLOWED_ORIGINS` must contain this site's address.

## Admin

`/admin` manages enquiries, products, prices and company details. There is no sign-up page.
