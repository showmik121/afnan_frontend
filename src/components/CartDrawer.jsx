import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Close } from './Icons.jsx';
import CartLine from './CartLine.jsx';
import { useCart } from '../context/CartContext.jsx';
import { FREE_DELIVERY_AT, tk } from '../data/products.js';

export function FreeDeliveryBar({ subtotal }) {
  const left = FREE_DELIVERY_AT - subtotal;
  return (
    <div>
      <div style={{ fontSize: 13, color: 'var(--muted)' }}>
        {left > 0 ? <>Add <b style={{ color: 'var(--navy)' }}>{tk(left)}</b> more for free delivery</> : <b style={{ color: 'var(--teal)' }}>You've unlocked free delivery</b>}
      </div>
      <div className="bar"><i style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_AT) * 100)}%` }} /></div>
    </div>
  );
}

export default function CartDrawer() {
  const { lines, subtotal, drawerOpen, closeDrawer } = useCart();
  const closeRef = useRef(null);

  useEffect(() => {
    if (drawerOpen) closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && closeDrawer();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, closeDrawer]);

  return (
    <>
      <div className={`scrim${drawerOpen ? ' on' : ''}`} onClick={closeDrawer} />
      <aside className={`drawer${drawerOpen ? ' on' : ''}`} aria-label="Cart" aria-hidden={!drawerOpen}>
        <div className="drawer-h">
          <h2>Your cart</h2>
          <button ref={closeRef} className="icon-btn" onClick={closeDrawer} aria-label="Close cart"><Close /></button>
        </div>
        <div className="drawer-b">
          {lines.length ? lines.map((l) => <CartLine key={l.key} line={l} />) : (
            <div className="empty"><b>Your cart is empty</b>Add a cup or two to get started.</div>
          )}
        </div>
        {lines.length > 0 && (
          <div className="drawer-f">
            <FreeDeliveryBar subtotal={subtotal} />
            <div className="row" style={{ fontWeight: 700, color: 'var(--navy)' }}><span>Subtotal</span><span>{tk(subtotal)}</span></div>
            <Link to="/checkout" className="btn btn-primary btn-block" onClick={closeDrawer}>Checkout</Link>
            <Link to="/checkout" className="btn btn-outline btn-block" onClick={closeDrawer}>View cart</Link>
          </div>
        )}
      </aside>
    </>
  );
}
