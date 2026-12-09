// Reusable page sections shared by several pages.
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Target } from './Icons.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';

export function SectionHead({ eyebrow, title, sub, link, center }) {
  return (
    <div className={`sec-head reveal${center ? ' center' : ''}`}>
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {link && <Link to={link[1]} className="link-arrow">{link[0]} <ArrowRight size={16} /></Link>}
    </div>
  );
}

export function BrandGrid() {
  return (
    <div className="grid g5">
      {PRODUCTS.map((p) => (
        <Link to={`/product/${p.id}`} className="brand-card reveal" key={p.id}>
          <div className="img" style={{ background: p.bg }}><img src={imgFor(p)} alt={`${p.name} sachet`} loading="lazy" /></div>
          <div className="body">
            <h3>{p.name}</h3>
            <div className="bn">{p.bn}</div>
            <p>{p.desc}</p>
            <span className="link-arrow">View product <ArrowRight size={16} /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function MissionVisionCards() {
  return (
    <div className="grid g2">
      <div className="mv-card reveal" style={{ background: 'var(--navy)', color: '#fff' }}>
        <h3 style={{ color: 'var(--orange)' }}><Target size={20} />Our mission</h3>
        <div>
          <p className="big" style={{ color: '#fff' }}>To bring a rich, consistent and affordable cup of tea and coffee to every home, office and tong stall in Bangladesh.</p>
          <p className="bn" style={{ marginTop: 14 }}>বাংলাদেশের প্রতিটি ঘর, অফিস আর চায়ের দোকানে সাশ্রয়ী দামে প্রতিবার একই স্বাদের চা ও কফি পৌঁছে দেওয়া।</p>
        </div>
      </div>
      <div className="mv-card reveal" style={{ background: 'var(--orange-soft)' }}>
        <h3 style={{ color: 'var(--red)' }}><Eye size={20} />Our vision</h3>
        <div>
          <p className="big" style={{ color: 'var(--navy)' }}>To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
          <p className="bn" style={{ marginTop: 14, color: 'var(--ink)' }}>মান, স্বাদ আর বিশ্বাসে বাংলাদেশের সবচেয়ে প্রিয় প্রিমিক্স ব্র্যান্ড হয়ে ওঠা।</p>
        </div>
      </div>
    </div>
  );
}

export function DealerBand() {
  return (
    <div className="cta-band reveal">
      <div className="copy">
        <div className="eyebrow">Wholesale &amp; dealers</div>
        <h2>Sell Affan premixes in your shop.</h2>
        <p>Dealer prices on sachets and on Kara and Fu 1 kg packs — made for tea stalls, grocery shops, offices and restaurants.</p>
        <div className="cta-row">
          <Link to="/wholesale" className="btn btn-primary">Become a dealer <ArrowRight size={16} /></Link>
          <Link to="/shop/bulk" className="btn btn-ghost-light">See 1 kg packs</Link>
        </div>
      </div>
      <div className="art" aria-hidden="true">
        <img className="a" src="/img/kara-1kg.webp" alt="" />
        <img className="b" src="/img/fu-1kg.webp" alt="" />
      </div>
    </div>
  );
}
