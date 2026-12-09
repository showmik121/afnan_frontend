import { useState } from 'react';
import { Chat, Mail, Phone, Pin } from '../components/Icons.jsx';
import { COMPANY, PRODUCTS } from '../data/products.js';
import useTheme from '../hooks/useTheme.js';

const PHONE_RE = /^01[3-9]\d{8}$/;

export default function Contact() {
  useTheme(PRODUCTS[2]);
  const [type, setType] = useState('dealer');
  const [f, setF] = useState({ name: '', phone: '', shop: '', area: '', biz: 'Tea stall', qty: 'Under 10 kg', msg: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const dealer = type === 'dealer';
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); setSent(false); };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name';
    if (!PHONE_RE.test(f.phone.replace(/\D/g, ''))) er.phone = 'Enter a valid 11-digit number';
    setErrors(er);
    if (Object.keys(er).length) return;
    // TODO: send the enquiry to the backend API here.
    setSent(true);
    setF({ ...f, name: '', phone: '', shop: '', area: '', msg: '' });
  };

  return (
    <div className="wrap page-top">
      <div className="eyebrow">Contact · Wholesale</div>
      <h1 className="disp ct-title">Let's talk tea.</h1>
      <p className="ct-lead">Questions about an order, or want to sell Affan premixes in your shop? Send us a message and we'll call you back.</p>

      <div className="ct">
        <form className="panel" onSubmit={submit} noValidate>
          <div className="seg" role="group" aria-label="Enquiry type">
            <button type="button" className={dealer ? 'on' : ''} onClick={() => setType('dealer')}>Wholesale / dealer</button>
            <button type="button" className={!dealer ? 'on' : ''} onClick={() => setType('general')}>General question</button>
          </div>
          <div className="fgrid">
            <div className={`fld${errors.name ? ' bad' : ''}`}><label htmlFor="c-name">Your name</label><input id="c-name" placeholder="Full name" value={f.name} onChange={set('name')} />{errors.name && <div className="err">{errors.name}</div>}</div>
            <div className={`fld${errors.phone ? ' bad' : ''}`}><label htmlFor="c-phone">Mobile number</label><input id="c-phone" type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={f.phone} onChange={set('phone')} />{errors.phone && <div className="err">{errors.phone}</div>}</div>
            {dealer && (
              <>
                <div className="fld"><label htmlFor="c-shop">Shop / business name</label><input id="c-shop" placeholder="e.g. Rahim Tea Stall" value={f.shop} onChange={set('shop')} /></div>
                <div className="fld"><label htmlFor="c-area">District &amp; area</label><input id="c-area" placeholder="e.g. Gazipur, Sreepur" value={f.area} onChange={set('area')} /></div>
                <div className="fld"><label htmlFor="c-biz">Business type</label><select id="c-biz" value={f.biz} onChange={set('biz')}><option>Tea stall</option><option>Grocery / retail shop</option><option>Restaurant / office</option><option>Distributor</option></select></div>
                <div className="fld"><label htmlFor="c-qty">Monthly quantity</label><select id="c-qty" value={f.qty} onChange={set('qty')}><option>Under 10 kg</option><option>10–50 kg</option><option>50 kg or more</option></select></div>
              </>
            )}
            <div className="fld full"><label htmlFor="c-msg">Message</label><textarea id="c-msg" rows={4} placeholder={dealer ? 'Which products and sizes do you need?' : 'How can we help?'} value={f.msg} onChange={set('msg')} /></div>
          </div>
          <button className="btn btn-accent" type="submit" style={{ marginTop: 22, minHeight: 56, ...(sent ? { background: '#2E8B3A' } : {}) }}>
            {sent ? "Sent ✓ We'll call you soon" : dealer ? 'Request dealer price' : 'Send message'}
          </button>
        </form>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="info-card">
            <div className="disp" style={{ fontSize: 19, fontWeight: 800 }}>{COMPANY.name}</div>
            <p className="bn" style={{ margin: '6px 0 16px', color: 'rgba(255,255,255,.7)' }}>{COMPANY.nameBn} · {COMPANY.addressBn}</p>
            <span><Phone />{COMPANY.phone}</span>
            <span><Chat />WhatsApp: {COMPANY.whatsapp}</span>
            <span><Mail />{COMPANY.email}</span>
            <span><Pin />{COMPANY.address}</span>
          </div>
          <div className="why-card">
            <div className="disp" style={{ fontSize: 19, fontWeight: 800, color: '#8E1520' }}>Why sell Affan?</div>
            <ul><li>Dealer price on 1 kg packs</li><li>Fast-moving 12–20 g sachets</li><li>Delivery to your shop</li></ul>
            <img src="/img/fu-1kg.webp" alt="" />
          </div>
        </aside>
      </div>
      <div style={{ height: 100 }} />
    </div>
  );
}
