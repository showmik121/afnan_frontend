import { Link, useLocation, useParams } from 'react-router-dom';
import { Check } from '../components/Icons.jsx';
import { tk } from '../data/products.js';

function lastOrder() {
  try { return JSON.parse(sessionStorage.getItem('affan-last-order')); } catch { return null; }
}

export default function OrderSuccess() {
  const { orderNo } = useParams();
  const { state } = useLocation();
  const o = state || lastOrder() || { orderNo };

  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 860, textAlign: 'center' }}>
        <div className="ok-ic"><Check size={50} strokeWidth={2.6} /></div>
        <h1 style={{ fontSize: 'clamp(32px,5vw,48px)', margin: '24px 0 8px' }}>Thank you! Your order is placed.</h1>
        <p className="bn" style={{ fontSize: 20, fontWeight: 600, color: 'var(--teal)' }}>ধন্যবাদ! আপনার অর্ডার আমরা পেয়েছি।</p>
        <p style={{ color: 'var(--muted)', maxWidth: 540, margin: '12px auto 32px' }}>
          Order <b style={{ color: 'var(--navy)' }}>#{o.orderNo}</b>.
          {o.phone && <> Our team will call <b style={{ color: 'var(--navy)' }}>{o.phone}</b> to confirm before shipping.</>}
        </p>
        <div className="panel" style={{ textAlign: 'left' }}>
          <div className="track">
            <div className="on"><i /><b>Placed</b><span>Just now</span></div>
            <div><i /><b>Confirmed</b><span>By phone call</span></div>
            <div><i /><b>Shipped</b><span>With courier</span></div>
            <div><i /><b>Delivered</b><span>{o.eta || '2–4 days'}</span></div>
          </div>
          {o.items && (
            <div className="grid g3" style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--line)', fontSize: 14 }}>
              <div><div style={{ color: 'var(--muted)' }}>Deliver to</div><b style={{ color: 'var(--navy)' }}>{o.name}</b><div>{o.address}</div></div>
              <div><div style={{ color: 'var(--muted)' }}>Payment</div><b style={{ color: 'var(--navy)' }}>{o.payment}</b><div>Total <b>{tk(o.total)}</b></div></div>
              <div><div style={{ color: 'var(--muted)' }}>Items</div>{o.items.map((t) => <div key={t}>{t}</div>)}</div>
            </div>
          )}
        </div>
        <div className="cta-row" style={{ justifyContent: 'center', marginTop: 28 }}>
          <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
          <Link to="/" className="btn btn-outline">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
