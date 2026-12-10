import { useState } from 'react';

const PHONE_RE = /^01[3-9]\d{8}$/;

// Shared enquiry form: dealer = wholesale fields, otherwise a general message form.
export default function EnquiryForm({ dealer = false }) {
  const [f, setF] = useState({ name: '', phone: '', shop: '', area: '', biz: 'Tea stall', qty: 'Under 10 kg', msg: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const formName = dealer ? 'dealer' : 'contact';
  const id = (k) => `${formName}-${k}`;
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); if (status !== 'sending') setStatus('idle'); };

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name';
    if (!PHONE_RE.test(f.phone.replace(/\D/g, ''))) er.phone = 'Enter a valid 11-digit mobile number';
    if (dealer && !f.area.trim()) er.area = 'Please enter your district and area';
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(id(Object.keys(er)[0]))?.focus();
      return;
    }
    // Netlify Forms: the matching hidden form lives in index.html.
    const keys = dealer ? ['name', 'phone', 'shop', 'area', 'biz', 'qty', 'msg'] : ['name', 'phone', 'msg'];
    const body = new URLSearchParams({ 'form-name': formName, 'bot-field': '' });
    keys.forEach((k) => body.append(k, f[k]));
    setStatus('sending');
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!res.ok) throw new Error(res.status);
      setStatus('sent');
      setF({ ...f, name: '', phone: '', shop: '', area: '', msg: '' });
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
      <div className="fgrid">
        {fld('name', 'Your name', <input id={id('name')} name="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id('name')}-err` : undefined} placeholder="Full name" value={f.name} onChange={set('name')} />)}
        {fld('phone', 'Mobile number', <input id={id('phone')} name="phone" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id('phone')}-err` : undefined} type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={f.phone} onChange={set('phone')} />)}
        {dealer && (
          <>
            {fld('shop', 'Shop / business name', <input id={id('shop')} name="shop" aria-invalid={!!errors.shop} aria-describedby={errors.shop ? `${id('shop')}-err` : undefined} placeholder="e.g. Rahim Tea Stall" value={f.shop} onChange={set('shop')} />)}
            {fld('area', 'District & area', <input id={id('area')} name="area" aria-invalid={!!errors.area} aria-describedby={errors.area ? `${id('area')}-err` : undefined} placeholder="e.g. Gazipur, Sreepur" value={f.area} onChange={set('area')} />)}
            {fld('biz', 'Business type', <select id={id('biz')} name="biz" aria-invalid={!!errors.biz} aria-describedby={errors.biz ? `${id('biz')}-err` : undefined} value={f.biz} onChange={set('biz')}><option>Tea stall</option><option>Grocery / retail shop</option><option>Restaurant / office</option><option>Distributor</option></select>)}
            {fld('qty', 'Monthly quantity', <select id={id('qty')} name="qty" aria-invalid={!!errors.qty} aria-describedby={errors.qty ? `${id('qty')}-err` : undefined} value={f.qty} onChange={set('qty')}><option>Under 10 kg</option><option>10–50 kg</option><option>50 kg or more</option></select>)}
          </>
        )}
        <div className="fld full"><label htmlFor={id('msg')}>Message</label><textarea id={id('msg')} name="msg" rows={4} placeholder={dealer ? 'Which products and sizes do you need?' : 'How can we help?'} value={f.msg} onChange={set('msg')} /></div>
      </div>
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'} style={{ marginTop: 20, minHeight: 52 }}>
        {status === 'sending' ? 'Sending…' : dealer ? 'Request dealer price' : 'Send message'}
      </button>
      <p className={`f-status ${status}`} role="status" aria-live="polite">
        {status === 'sent' && "Thanks! We got your message and will call you within one working day."}
        {status === 'failed' && "Sorry, your message didn't go through. Check your connection and try again."}
      </p>
    </form>
  );
}
