import { useState } from 'react';

const PHONE_RE = /^01[3-9]\d{8}$/;

// Shared enquiry form: dealer = wholesale fields, otherwise a general message form.
export default function EnquiryForm({ dealer = false }) {
  const [f, setF] = useState({ name: '', phone: '', shop: '', area: '', biz: 'Tea stall', qty: 'Under 10 kg', msg: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); setSent(false); };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name';
    if (!PHONE_RE.test(f.phone.replace(/\D/g, ''))) er.phone = 'Enter a valid 11-digit mobile number';
    if (dealer && !f.area.trim()) er.area = 'Please enter your district and area';
    setErrors(er);
    if (Object.keys(er).length) return;
    // TODO: send the enquiry to the backend API here.
    setSent(true);
    setF({ ...f, name: '', phone: '', shop: '', area: '', msg: '' });
  };

  const fld = (k, label, input) => (
    <div className={`fld${errors[k] ? ' bad' : ''}`}>
      <label htmlFor={`e-${k}`}>{label}</label>{input}{errors[k] && <div className="err">{errors[k]}</div>}
    </div>
  );

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <h2>{dealer ? 'Dealer enquiry' : 'Send us a message'}</h2>
      <div className="fgrid">
        {fld('name', 'Your name', <input id="e-name" placeholder="Full name" value={f.name} onChange={set('name')} />)}
        {fld('phone', 'Mobile number', <input id="e-phone" type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={f.phone} onChange={set('phone')} />)}
        {dealer && (
          <>
            {fld('shop', 'Shop / business name', <input id="e-shop" placeholder="e.g. Rahim Tea Stall" value={f.shop} onChange={set('shop')} />)}
            {fld('area', 'District & area', <input id="e-area" placeholder="e.g. Gazipur, Sreepur" value={f.area} onChange={set('area')} />)}
            {fld('biz', 'Business type', <select id="e-biz" value={f.biz} onChange={set('biz')}><option>Tea stall</option><option>Grocery / retail shop</option><option>Restaurant / office</option><option>Distributor</option></select>)}
            {fld('qty', 'Monthly quantity', <select id="e-qty" value={f.qty} onChange={set('qty')}><option>Under 10 kg</option><option>10–50 kg</option><option>50 kg or more</option></select>)}
          </>
        )}
        <div className="fld full"><label htmlFor="e-msg">Message</label><textarea id="e-msg" rows={4} placeholder={dealer ? 'Which products and sizes do you need?' : 'How can we help?'} value={f.msg} onChange={set('msg')} /></div>
      </div>
      <button className="btn btn-primary" type="submit" style={{ marginTop: 20, minHeight: 52, ...(sent ? { background: 'var(--teal)' } : {}) }}>
        {sent ? "Sent ✓ We'll call you soon" : dealer ? 'Request dealer price' : 'Send message'}
      </button>
    </form>
  );
}
