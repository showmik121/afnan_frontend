import { apiUrl } from '../data/apiUrl.js';
import { useState } from 'react';
import { useProducts } from '../data/catalogue.jsx';

const PHONE_RE = /^01[3-9]\d{8}$/;

// Shared enquiry form: dealer = wholesale fields, otherwise a general message form.
export default function EnquiryForm({ dealer = false }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', topic: 'Others', subject: '', shop: '', area: '', biz: 'Tea stall', qty: 'Under 10 kg', msg: '', hp_field: '' });
  const [errors, setErrors] = useState({});
  const { products } = useProducts();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed | limited
  const formName = dealer ? 'dealer' : 'contact';
  const id = (k) => `${formName}-${k}`;
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); if (status !== 'sending') setStatus('idle'); };

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name';
    if (!PHONE_RE.test(f.phone.replace(/\D/g, ''))) er.phone = 'Enter a valid 11-digit mobile number';
    if (!dealer && f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) er.email = 'Enter a valid email address';
    if (dealer && !f.area.trim()) er.area = 'Please enter your district and area';
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(id(Object.keys(er)[0]))?.focus();
      return;
    }
    const keys = dealer ? ['name', 'phone', 'shop', 'area', 'biz', 'qty', 'msg'] : ['name', 'email', 'phone', 'topic', 'subject', 'msg'];
    const row = Object.fromEntries(keys.map((k) => [k, f[k].trim()]));
    row.phone = row.phone.replace(/\D/g, '');
    row.hp_field = f.hp_field;
    setStatus('sending');
    try {
      const res = await fetch(apiUrl(`/api/${formName}`), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(row) });
      if (res.status === 429) { setStatus('limited'); return; }
      if (!res.ok) throw new Error(res.status);
      setStatus('sent');
      setF({ ...f, name: '', email: '', phone: '', subject: '', shop: '', area: '', msg: '' });
    } catch {
      setStatus('failed');
    }
  };

  const fld = (k, label, input) => (
    <div className={`fld${errors[k] ? ' bad' : ''}`}>
      <label htmlFor={id(k)}>{label}</label>{input}{errors[k] && <div className="err" id={`${id(k)}-err`}>{errors[k]}</div>}
    </div>
  );

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <h2>{dealer ? 'Dealer enquiry' : 'Send us a message'}</h2>
      {/* Honeypot: off screen and skipped by keyboard and screen readers. Only bots fill it. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: -10000, width: 1, height: 1, overflow: 'hidden' }}>
        <input name="hp_field" tabIndex={-1} autoComplete="off" value={f.hp_field} onChange={set('hp_field')} />
      </div>
      <div className="fgrid">
        {fld('name', 'Your name', <input id={id('name')} name="name" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id('name')}-err` : undefined} placeholder="Full name" value={f.name} onChange={set('name')} />)}
        {fld('phone', 'Mobile number', <input id={id('phone')} name="phone" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id('phone')}-err` : undefined} type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={f.phone} onChange={set('phone')} />)}
        {!dealer && (
          <>
            {fld('email', 'Email address (optional)', <input id={id('email')} name="email" maxLength={200} type="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id('email')}-err` : undefined} placeholder="you@example.com" value={f.email} onChange={set('email')} />)}
            {fld('topic', 'Your query is for', <select id={id('topic')} name="topic" value={f.topic} onChange={set('topic')}><option>Others</option>{products.map((x) => <option key={x.id}>{x.name}</option>)}<option>Becoming a dealer</option></select>)}
            {fld('subject', 'Subject', <input id={id('subject')} name="subject" maxLength={200} placeholder="What is this about?" value={f.subject} onChange={set('subject')} />)}
          </>
        )}
        {dealer && (
          <>
            {fld('shop', 'Shop / business name', <input id={id('shop')} name="shop" maxLength={200} aria-invalid={!!errors.shop} aria-describedby={errors.shop ? `${id('shop')}-err` : undefined} placeholder="e.g. Rahim Tea Stall" value={f.shop} onChange={set('shop')} />)}
            {fld('area', 'District & area', <input id={id('area')} name="area" maxLength={200} aria-invalid={!!errors.area} aria-describedby={errors.area ? `${id('area')}-err` : undefined} placeholder="e.g. Gazipur, Sreepur" value={f.area} onChange={set('area')} />)}
            {fld('biz', 'Business type', <select id={id('biz')} name="biz" aria-invalid={!!errors.biz} aria-describedby={errors.biz ? `${id('biz')}-err` : undefined} value={f.biz} onChange={set('biz')}><option>Tea stall</option><option>Grocery / retail shop</option><option>Restaurant / office</option><option>Distributor</option></select>)}
            {fld('qty', 'Monthly quantity', <select id={id('qty')} name="qty" aria-invalid={!!errors.qty} aria-describedby={errors.qty ? `${id('qty')}-err` : undefined} value={f.qty} onChange={set('qty')}><option>Under 10 kg</option><option>10–50 kg</option><option>50 kg or more</option></select>)}
          </>
        )}
        <div className="fld full"><label htmlFor={id('msg')}>{dealer ? 'Message' : 'Your query'}</label><textarea id={id('msg')} name="msg" maxLength={2000} rows={4} placeholder={dealer ? 'Which products and sizes do you need?' : 'How can we help?'} value={f.msg} onChange={set('msg')} /></div>
      </div>
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'} style={{ marginTop: 20, minHeight: 52 }}>
        {status === 'sending' ? 'Sending…' : dealer ? 'Request dealer price' : 'Send message'}
      </button>
      <p className={`f-status ${status === 'limited' ? 'failed' : status}`} role="status" aria-live="polite">
        {status === 'sent' && "Thanks! We got your message and will call you within one working day."}
        {status === 'limited' && "Too many tries. Please wait a minute and send again."}
        {status === 'failed' && "Sorry, your message didn't go through. Check your connection and try again."}
      </p>
    </form>
  );
}
