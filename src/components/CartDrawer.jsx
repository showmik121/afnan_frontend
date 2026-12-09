import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Close } from './Icons.jsx';
import CartLine from './CartLine.jsx';
import { useCart } from '../context/CartContext.jsx';
import { FREE_DELIVERY_AT, tk } from '../data/products.js';

export default function CartDrawer() {
  const { lines, subtotal, drawerOpen, closeDrawer } = useCart();
  const closeRef = useRef(null);
  const left = FREE_DELIVERY_AT - subtotal;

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
          <button ref={closeRef} className="icon-btn" onClick={closeDrawer} aria-label="Close cart" style={{ background: '#EFEBE1' }}><Close /></button>
        </div>
        <div className="drawer-b">
          {lines.length ? lines.map((l) => <CartLine key={l.key} line={l} />) : (
            <div className="empty"><b>Your cart is empty</b>Add a cup or two to get started.</div>
          )}
        </div>
        {lines.length > 0 && (
          <div className="drawer-f">
            <div>
              <div className="free">
                {left > 0 ? <>Add <b>{tk(left)}</b> more for free delivery</> : <b style={{ color: '#2E8B3A' }}>You've unlocked free delivery</b>}
              </div>
              <div className="bar"><i style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_AT) * 100)}%` }} /></div>
            </div>
            <div className="row"><span>Subtotal</span><b>{tk(subtotal)}</b></div>
            <Link to="/checkout" className="btn btn-accent" onClick={closeDrawer} style={{ width: '100%' }}>Checkout</Link>
            <button className="btn btn-ghost" onClick={closeDrawer} style={{ width: '100%' }}>Keep shopping</button>
          </div>
        )}
      </aside>
    </>
  );
}
