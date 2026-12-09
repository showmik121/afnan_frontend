import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { ArrowRight, Chat, Clock, Mail, Phone, Pin } from '../components/Icons.jsx';
import { COMPANY } from '../data/products.js';

const CARDS = [
  { Icon: Pin, t: 'Visit us', lines: [COMPANY.name, COMPANY.address, COMPANY.addressBn], bg: '#FBE7E9', c: 'var(--red)' },
  { Icon: Phone, t: 'Call or WhatsApp', lines: [COMPANY.phone, `WhatsApp: ${COMPANY.whatsapp}`, COMPANY.hours], bg: 'var(--teal-soft)', c: 'var(--teal)' },
  { Icon: Mail, t: 'Email us', lines: [COMPANY.email, 'We reply within one working day'], bg: 'var(--orange-soft)', c: '#C26A16' },
];

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" sub="Questions about an order, our products or wholesale? We're happy to help." crumbs={[['Contact']]} />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="grid g3" style={{ marginBottom: 32 }}>
            {CARDS.map(({ Icon, t, lines, bg, c }) => (
              <div className="card" key={t}>
                <div className="icon-box" style={{ background: bg, color: c }}><Icon size={24} /></div>
                <h3>{t}</h3>
                {lines.map((l, i) => <p key={l} className={i === 2 && t === 'Visit us' ? 'bn' : undefined}>{l}</p>)}
              </div>
            ))}
          </div>
          <div className="co">
            <EnquiryForm />
            <aside style={{ display: 'grid', gap: 16 }}>
              <div className="panel" style={{ background: 'var(--navy)', color: '#fff', border: 0 }}>
                <h2 style={{ color: '#fff' }}>Want to sell Affan?</h2>
                <p style={{ color: 'rgba(255,255,255,.78)', marginBottom: 18 }}>Get dealer prices on sachets and 1 kg packs for your shop.</p>
                <Link to="/wholesale" className="btn btn-primary">Become a dealer <ArrowRight size={16} /></Link>
              </div>
              <div className="panel">
                <h2>Quick answers</h2>
                <p style={{ color: 'var(--muted)', marginBottom: 14 }}>Delivery times, payment methods and how much water to add.</p>
                <Link to="/faq" className="link-arrow">Read the FAQ <ArrowRight size={16} /></Link>
              </div>
              <div className="panel" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span className="icon-box" style={{ margin: 0, background: 'var(--cream)', color: 'var(--navy)' }}><Clock size={22} /></span>
                <div><b style={{ color: 'var(--navy)' }}>Office hours</b><div style={{ color: 'var(--muted)', fontSize: 14 }}>{COMPANY.hours}</div></div>
                <span className="icon-box" style={{ margin: '0 0 0 auto', background: 'var(--cream)', color: 'var(--teal)' }}><Chat size={22} /></span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
