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
    <div className="wrap page-top">
      <div className="ok">
        <div className="ok-ic"><Check size={54} stroke="#fff" strokeWidth={2.6} /></div>
        <h1>Order placed!</h1>
        <p className="bn" style={{ fontSize: 21, fontWeight: 600, color: '#1E5B2A', margin: 0 }}>ধন্যবাদ! আপনার অর্ডার আমরা পেয়েছি।</p>
        <p style={{ color: 'var(--muted)', lineHeight: 1.6, maxWidth: 520, margin: '12px auto 36px' }}>
          Order <b style={{ color: 'var(--ink)' }}>#{o.orderNo}</b>.
          {o.phone && <> Our team will call <b style={{ color: 'var(--ink)' }}>{o.phone}</b> to confirm before shipping.</>}
        </p>
        <div className="panel" style={{ textAlign: 'left' }}>
          <div className="track">
            <div className="on"><i /><b>Placed</b><span>Just now</span></div>
            <div><i /><b>Confirmed</b><span>By phone call</span></div>
            <div><i /><b>Shipped</b><span>With courier</span></div>
            <div><i /><b>Delivered</b><span>{o.eta || '2–4 days'}</span></div>
          </div>
          {o.items && (
            <div className="ok-grid">
              <div><small>Deliver to</small><b>{o.name}</b><div>{o.address}</div></div>
              <div><small>Payment</small><b>{o.payment}</b><div>Total <b>{tk(o.total)}</b></div></div>
              <div><small>Items</small>{o.items.map((t) => <div key={t}>{t}</div>)}</div>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 30 }}>
          <Link to="/shop" className="btn btn-dark">Continue shopping</Link>
          <Link to="/" className="btn btn-ghost">Back to home</Link>
        </div>
      </div>
      <div style={{ height: 100 }} />
    </div>
  );
}
