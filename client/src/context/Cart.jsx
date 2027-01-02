import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { skuOf, unitPrice } from '../data/products.js';

const KEY = 'affan-cart';
const MAX = 99;
const Ctx = createContext(null);

// Saved as { "kara-12": 3 } — 3 cartons of the 12 g sachet. Unknown packs and bad numbers are dropped on load.
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY)) || {};
    return Object.fromEntries(Object.entries(raw).filter(([k, n]) => skuOf(k) && Number.isInteger(n) && n > 0 && n <= MAX));
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [qty, setQty] = useState(load);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(qty)); } catch { /* private mode */ } }, [qty]);

  const value = useMemo(() => {
    const set = (key, n) => setQty((c) => {
      const next = { ...c };
      if (n < 1) delete next[key]; else next[key] = Math.min(n, MAX);
      return next;
    });
    const items = Object.entries(qty).map(([key, n]) => ({ ...skuOf(key), n }));
    return {
      items, open, setOpen, set,
      qtyOf: (key) => qty[key] || 0,
      add: (key, n = 1) => setQty((c) => ({ ...c, [key]: Math.min((c[key] || 0) + n, MAX) })),
      clear: () => setQty({}),
      count: items.reduce((t, i) => t + i.n, 0),
      total: items.reduce((t, i) => t + i.n * unitPrice(i.s), 0),
    };
  }, [qty, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
