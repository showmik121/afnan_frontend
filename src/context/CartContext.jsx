import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DELIVERY, FREE_DELIVERY_AT, skuOf } from '../data/products.js';

const CartContext = createContext(null);
const KEY = 'affan-cart';

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return v && typeof v === 'object' ? v : {};
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(load);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* storage unavailable */ }
  }, [cart]);

  const lines = useMemo(
    () => Object.entries(cart).map(([key, q]) => ({ ...skuOf(key), key, q })).filter((l) => l.p),
    [cart]
  );
  const count = lines.reduce((a, l) => a + l.q, 0);
  const subtotal = lines.reduce((a, l) => a + l.s.price * l.q, 0);
  const deliveryFee = (zone) => (subtotal >= FREE_DELIVERY_AT ? 0 : DELIVERY[zone].fee);

  const add = useCallback((key, q = 1, { silent } = {}) => {
    setCart((c) => ({ ...c, [key]: (c[key] || 0) + q }));
    if (!silent) {
      setToast({ key, at: Date.now() });
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 2600);
    }
  }, []);
  const setQty = useCallback((key, q) => setCart((c) => ({ ...c, [key]: Math.max(1, q) })), []);
  const remove = useCallback((key) => setCart((c) => { const n = { ...c }; delete n[key]; return n; }), []);
  const clear = useCallback(() => setCart({}), []);

  const value = {
    cart, lines, count, subtotal, deliveryFee, add, setQty, remove, clear,
    drawerOpen, openDrawer: () => setDrawerOpen(true), closeDrawer: () => setDrawerOpen(false),
    toast, hideToast: () => setToast(null),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
