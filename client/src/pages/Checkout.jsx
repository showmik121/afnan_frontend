import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CartLines } from '../components/Shop.jsx';
import { useCart } from '../context/Cart.jsx';
import { CARTON, isCarton, sizeLabel, tk, unitNoun, unitPrice } from '../data/products.js';

const PHONE_RE = /^01[3-9]\d{8}$/;
const FIELDS = [
  ['name', 'Your name', { autoComplete: 'name', maxLength: 100 }],
  ['phone', 'Mobile number', { type: 'tel', inputMode: 'numeric', autoComplete: 'tel', placeholder: '01XXXXXXXXX' }],
];

// Orders use the contact endpoint, so they land in contact_messages with the topic "Website order".
export default function Checkout() {
  const { items, count, total, clear } = useCart();
  const [f, setF] = useState({ name: '', phone: '', address: '', note: '' });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle');
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: undefined }); };

  const submit = async (e) => {
    e.preventDefault();
    const phone = f.phone.replace(/\D/g, '');
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name';
    if (!PHONE_RE.test(phone)) er.phone = 'Enter a valid 11-digit mobile number';
    if (!f.address.trim()) er.address = 'Please enter your delivery address';
    setErr(er);
    const first = Object.keys(er)[0];
    if (first) { document.getElementById(`order-${first}`)?.focus(); return; }
    setStatus('sending');
    const lines = items.map(({ p, s, n }) => {
      const unit = `${n} ${unitNoun(s)}${n === 1 ? '' : 's'}`;
      const inside = isCarton(s) ? ` (${n * CARTON} sachets)` : '';
      return `${unit} x ${p.name} ${sizeLabel(s)}${inside} = ${tk(unitPrice(s) * n)}`;
    });
    const msg = [...lines, `Total: ${tk(total)}`, `Address: ${f.address.trim()}`, f.note.trim() && `Note: ${f.note.trim()}`].filter(Boolean).join('\n');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name.trim(), phone, topic: 'Website order', subject: `${count} ${count === 1 ? 'unit' : 'units'}, ${tk(total)}`, msg }) });
      if (!res.ok) throw new Error(res.status);
      clear();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="page cl-wrap sh-done" role="status">
        <h1>We got your order</h1>
        <p>We will call {f.phone} to confirm the price, delivery charge and payment before we send anything.</p>
        <Link to="/products" className="cl-btn">Back to products</Link>
      </div>
    );
  }
  if (!count) {
    return <div className="page cl-wrap sh-done"><h1>Your cart is empty</h1><p>Sachets are sold by the carton and 1 kg bags one at a time. Add a few and come back here.</p><Link to="/products" className="cl-btn">See the products</Link></div>;
  }
  return (
    <div className="page cl-wrap sh-check">
      <h1>Place your order</h1>
      <div>
        <form className="panel" onSubmit={submit} noValidate>
          {FIELDS.map(([k, label, props]) => (
            <div key={k} className={`fld${err[k] ? ' bad' : ''}`}>
              <label htmlFor={`order-${k}`}>{label}</label>
              <input id={`order-${k}`} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `order-${k}-err` : undefined} {...props} />
              {err[k] && <div className="err" id={`order-${k}-err`}>{err[k]}</div>}
            </div>
          ))}
          <div className={`fld${err.address ? ' bad' : ''}`}>
            <label htmlFor="order-address">Delivery address</label>
            <textarea id="order-address" rows={3} maxLength={400} autoComplete="street-address" placeholder="House, road, area, district" value={f.address} onChange={set('address')} aria-invalid={!!err.address} aria-describedby={err.address ? 'order-address-err' : undefined} />
            {err.address && <div className="err" id="order-address-err">{err.address}</div>}
          </div>
          <div className="fld"><label htmlFor="order-note">Note (optional)</label><textarea id="order-note" rows={2} maxLength={300} value={f.note} onChange={set('note')} /></div>
          <button className="cl-btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Place order'}</button>
          {status === 'failed' && <p className="err" role="alert">Your order did not go through. Your cart is still here, so please try again.</p>}
        </form>
        <aside className="sh-sum">
          <h2>Your cart</h2>
          <CartLines />
          <p><span>Total</span><b>{tk(total)}</b></p>
          <small>Sachets come in cartons of {CARTON}. Delivery is not included and nothing is charged here: we call you first to confirm.</small>
        </aside>
      </div>
    </div>
  );
}
