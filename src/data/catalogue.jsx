import { apiUrl } from './apiUrl.js';
import { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS } from './products.js';

// The bundled catalogue shows at once; the database one replaces it when it arrives.
// Without a provider (tests) or if the request fails, the bundled one stays.
const Catalogue = createContext({ products: PRODUCTS, loading: false });
export const useProducts = () => useContext(Catalogue);

export function CatalogueProvider({ children }) {
  const [state, setState] = useState({ products: PRODUCTS, loading: true });

  useEffect(() => {
    let active = true;
    const done = (products) => { if (active) setState({ products, loading: false }); };
    fetch(apiUrl('/api/products'))
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then(({ products }) => done(Array.isArray(products) && products.length ? products : PRODUCTS))
      .catch(() => done(PRODUCTS));
    return () => { active = false; };
  }, []);

  return <Catalogue.Provider value={state}>{children}</Catalogue.Provider>;
}
