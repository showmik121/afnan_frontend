import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import CartLine from '../components/CartLine.jsx';
import { FreeDeliveryBar } from '../components/CartDrawer.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { DELIVERY, tk } from '../data/products.js';

export default function Cart() {
  const { lines, subtotal, count } = useCart();
  return (
    <>
      <PageHero title="Your cart" sub={count ? `${count} item${count > 1 ? 's' : ''} in your cart` : undefined} crumbs={[['Shop', '/shop'], ['Cart']]} />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          {!lines.length ? (
            <div className="panel empty">
              <b>Your cart is empty</b>
              <p style={{ marginBottom: 20 }}>Browse our tea, coffee and drink premixes.</p>
              <Link to="/shop" className="btn btn-primary">Start shopping <ArrowRight size={16} /></Link>
            </div>
          ) : (
            <div className="co">
              <div className="panel" style={{ paddingTop: 8, paddingBottom: 8 }}>
                {lines.map((l) => <CartLine key={l.key} line={l} />)}
              </div>
              <aside className="panel sticky">
                <h2>Order summary</h2>
                <FreeDeliveryBar subtotal={subtotal} />
                <div style={{ marginTop: 14 }}>
                  <div className="row"><span>Subtotal</span><span>{tk(subtotal)}</span></div>
                  <div className="row" style={{ color: 'var(--muted)', fontSize: 14 }}><span>Delivery</span><span>{tk(DELIVERY.in.fee)} – {tk(DELIVERY.out.fee)}</span></div>
                  <div className="row total"><span>Estimated total</span><span>{tk(subtotal)}+</span></div>
                </div>
                <Link to="/checkout" className="btn btn-primary btn-block" style={{ marginTop: 18 }}>Proceed to checkout</Link>
                <Link to="/shop" className="btn btn-outline btn-block" style={{ marginTop: 10 }}>Continue shopping</Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
