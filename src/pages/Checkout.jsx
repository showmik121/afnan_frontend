import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { COMPANY, DELIVERY, PAYMENTS, PRODUCTS, imgFor, sizeLabel, tk } from '../data/products.js';
import useTheme from '../hooks/useTheme.js';

const DIVISIONS = ['Dhaka', 'Chattogram', 'Rajshahi', 'Khulna', 'Barishal', 'Sylhet', 'Rangpur', 'Mymensingh'];
const PHONE_RE = /^01[3-9]\d{8}$/;
const EMPTY = { name: '', phone: '', division: 'Dhaka', district: '', thana: '', email: '', address: '', note: '', mfsNo: '', trx: '' };

function Field({ id, label, error, optional, full, children }) {
  return (
    <div className={`fld${error ? ' bad' : ''}${full ? ' full' : ''}`}>
      <label htmlFor={id}>{label}{optional && <span style={{ color: 'var(--muted)', fontWeight: 400 }}> (optional)</span>}</label>
      {children}
      {error && <div className="err" role="alert">{error}</div>}
    </div>
  );
}

export default function Checkout() {
  const { lines, subtotal, deliveryFee, clear } = useCart();
  const nav = useNavigate();
  const [f, setF] = useState(EMPTY);
  const [zone, setZone] = useState('out');
  const [pay, setPay] = useState('cod');
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);
  useTheme(PRODUCTS[0]);

  const del = deliveryFee(zone);
  const total = subtotal + del;
  const mobile = pay !== 'cod';
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); };

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = 'Please enter your name';
    if (!PHONE_RE.test(f.phone.replace(/\D/g, ''))) e.phone = 'Enter a valid 11-digit mobile number';
    if (!f.district.trim()) e.district = 'Please enter your district';
    if (!f.thana.trim()) e.thana = 'Please enter your thana';
    if (!f.address.trim()) e.address = 'Please enter your address';
    if (mobile && !PHONE_RE.test(f.mfsNo.replace(/\D/g, ''))) e.mfsNo = 'Enter the number you paid from';
    if (mobile && !f.trx.trim()) e.trx = 'Enter the transaction ID';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!lines.length) { nav('/shop'); return; }
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { formRef.current?.querySelector(`#co-${first}`)?.focus(); return; }

    const orderNo = 'AF-' + Date.now().toString().slice(-6);
    const order = {
      orderNo, name: f.name, phone: f.phone,
      address: [f.address, f.thana, f.district].filter(Boolean).join(', '),
      payment: PAYMENTS[pay].label, total, eta: DELIVERY[zone].eta,
      items: lines.map((l) => `${l.p.name} · ${sizeLabel(l.s)} × ${l.q}`),
    };
    // TODO: send `order` to the backend API here.
    try { sessionStorage.setItem('affan-last-order', JSON.stringify(order)); } catch { /* ignore */ }
    clear();
    nav(`/order/${orderNo}`, { state: order });
  };

  return (
    <div className="wrap page-top">
      <div className="co-head">
        <div><div className="eyebrow">Secure checkout</div><h1 className="disp">Checkout</h1></div>
        <div className="steps-mini"><span style={{ color: '#2E8B3A' }}>Cart ✓</span><i className="on" /><span>Details</span><i /><span style={{ color: 'var(--muted)' }}>Done</span></div>
      </div>

      <form className="co" onSubmit={submit} noValidate ref={formRef}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="panel">
            <h2><span className="num">1</span>Delivery details</h2>
            <div className="fgrid">
              <Field id="co-name" label="Full name" error={errors.name}><input id="co-name" autoComplete="name" placeholder="Your full name" value={f.name} onChange={set('name')} /></Field>
              <Field id="co-phone" label="Mobile number" error={errors.phone}><input id="co-phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="01XXXXXXXXX" value={f.phone} onChange={set('phone')} /></Field>
              <Field id="co-division" label="Division"><select id="co-division" value={f.division} onChange={set('division')}>{DIVISIONS.map((d) => <option key={d}>{d}</option>)}</select></Field>
              <Field id="co-district" label="District" error={errors.district}><input id="co-district" placeholder="e.g. Gazipur" value={f.district} onChange={set('district')} /></Field>
              <Field id="co-thana" label="Thana / Upazila" error={errors.thana}><input id="co-thana" placeholder="e.g. Sreepur" value={f.thana} onChange={set('thana')} /></Field>
              <Field id="co-email" label="Email" optional><input id="co-email" type="email" autoComplete="email" placeholder="you@example.com" value={f.email} onChange={set('email')} /></Field>
              <Field id="co-address" label="Full address" error={errors.address} full><textarea id="co-address" rows={2} placeholder="House, road, area, nearest landmark" value={f.address} onChange={set('address')} /></Field>
              <Field id="co-note" label="Order note" optional full><input id="co-note" placeholder="Anything we should know?" value={f.note} onChange={set('note')} /></Field>
            </div>
          </div>

          <div className="panel">
            <h2><span className="num">2</span>Delivery area</h2>
            <div className="opts" role="radiogroup" aria-label="Delivery area">
              {Object.entries(DELIVERY).map(([k, z]) => (
                <label key={k} className={`opt${k === zone ? ' on' : ''}`}>
                  <input type="radio" name="zone" value={k} checked={k === zone} onChange={() => setZone(k)} />
                  <span className="dot" />
                  <span><b>{z.label}</b><small>{z.eta} · {tk(z.fee)}</small></span>
                </label>
              ))}
            </div>
          </div>

          <div className="panel">
            <h2><span className="num">3</span>Payment method</h2>
            <div className="opts" role="radiogroup" aria-label="Payment method">
              {Object.entries(PAYMENTS).map(([k, m]) => (
                <label key={k} className={`opt${k === pay ? ' on' : ''}`}>
                  <input type="radio" name="pay" value={k} checked={k === pay} onChange={() => setPay(k)} />
                  <span className="pm" style={{ background: m.color }}>{m.mark}</span>
                  <span><b>{m.label}</b><small>{m.sub}</small></span>
                </label>
              ))}
            </div>
            {mobile && (
              <div className="mfs on">
                <p>Send <b>{tk(total)}</b> to our <b>{PAYMENTS[pay].label}</b> merchant number <b>{COMPANY.merchantNumber}</b> using “Payment”, then enter the details below.</p>
                <div className="fgrid">
                  <Field id="co-mfsNo" label={`Your ${PAYMENTS[pay].label} number`} error={errors.mfsNo}><input id="co-mfsNo" type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={f.mfsNo} onChange={set('mfsNo')} /></Field>
                  <Field id="co-trx" label="Transaction ID" error={errors.trx}><input id="co-trx" placeholder="e.g. 9BX7K2LM4Q" style={{ textTransform: 'uppercase' }} value={f.trx} onChange={set('trx')} /></Field>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="panel sum">
          <h2>Order summary</h2>
          <div className="sum-lines">
            {lines.length ? lines.map((l) => (
              <div className="sum-line" key={l.key}>
                <div className="line-img" style={{ background: l.p.bg }}><img src={imgFor(l.p, l.s)} alt="" /></div>
                <div><b>{l.p.name}</b><small>{sizeLabel(l.s)} × {l.q}</small></div>
                <b>{tk(l.s.price * l.q)}</b>
              </div>
            )) : <p style={{ color: 'var(--muted)' }}>Your cart is empty. <Link to="/shop" className="link-u">Shop now</Link></p>}
          </div>
          <div className="stack">
            <div className="row"><span>Subtotal</span><span>{tk(subtotal)}</span></div>
            <div className="row"><span>Delivery <span style={{ color: 'var(--muted)' }}>· {DELIVERY[zone].label}</span></span><span>{del ? tk(del) : 'Free'}</span></div>
          </div>
          <div className="row total" style={{ padding: '16px 0', borderTop: '1px solid var(--line)' }}><span>Total</span><span>{tk(total)}</span></div>
          <button className="btn btn-accent" type="submit" style={{ width: '100%', minHeight: 58, fontSize: 16 }}>Place order</button>
          <p style={{ margin: '14px 0 0', fontSize: 12, color: 'var(--muted)', textAlign: 'center', lineHeight: 1.5 }}>We'll call you to confirm before we ship.</p>
        </aside>
      </form>
      <div style={{ height: 100 }} />
    </div>
  );
}
