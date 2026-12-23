import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Close, Coin, Label, Shield, Store } from '../components/Icons.jsx';
import { CERTS } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';

const ICONS = { store: Store, label: Label, coin: Coin, shield: Shield };

function Viewer({ cert, onClose }) {
  useEffect(() => {
    const off = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', off);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', off); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="qv" role="dialog" aria-modal="true" aria-label={cert.title} onClick={onClose}>
      <div className="qv-in" onClick={(e) => e.stopPropagation()}>
        <button className="qv-x" onClick={onClose} aria-label="Close"><Close size={20} /></button>
        <img src={cert.file} alt={`${cert.title} certificate`} />
      </div>
    </div>
  );
}

export default function Quality() {
  useReveal([]);
  const [open, setOpen] = useState(null);
  const total = CERTS.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="page">
      <section className="sx sx-paper qp" id="quality">
        <div className="wrap">
          <header className="qp-head reveal">
            <span className="ap-kicker">Licences &amp; certificates</span>
            <h1>Licensed. Certified. Trusted.</h1>
            <p>Affan Food &amp; Beverage holds the trade, tax and quality registrations required to make and sell food in Bangladesh. Every document is active and available on request.</p>
            <ul className="qp-pills" aria-label="Summary">
              <li><Check size={15} /> {total} documents</li>
              <li><Check size={15} /> All active</li>
              <li><Check size={15} /> Copies on request</li>
            </ul>
          </header>

          {CERTS.map((g) => (
            <div className="qp-grp reveal" key={g.group}>
              <h2><span>{g.group}</span><em>{g.items.length} {g.items.length === 1 ? 'doc' : 'docs'}</em></h2>
              <ul className="qp-grid">
                {g.items.map((c) => {
                  const Icon = ICONS[c.kind] || Shield;
                  return (
                    <li key={c.id} className="qp-c">
                      <span className="qp-ic"><Icon size={22} /></span>
                      <h3>{c.title}</h3>
                      <p className="qp-iss">{c.issuer}</p>
                      <p className="qp-no">{c.no}</p>
                      <div className="qp-row">
                        <span className="qp-st"><i /> Active</span>
                        <span className="qp-val">{c.valid}</span>
                      </div>
                      {c.file
                        ? <button className="qp-act" onClick={() => setOpen(c)}>View certificate <ArrowRight size={14} /></button>
                        : <Link className="qp-act" to="/contact">Request a copy <ArrowRight size={14} /></Link>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="qp-cta" id="copies">
        <div className="wrap">
          <div className="reveal">
            <span className="ap-kicker">Compliance documents</span>
            <h2>Need certified copies?</h2>
            <p>For a dealership, supplier audit or buyer due diligence, send us a request and we will share copies of the documents you need.</p>
            <ul>
              <li><Check size={16} /> Trade Licence</li>
              <li><Check size={16} /> TIN certificate</li>
              <li><Check size={16} /> VAT BIN certificate</li>
              <li><Check size={16} /> BSTI certification</li>
            </ul>
          </div>
          <div className="qp-cta-btns reveal">
            <Link to="/contact" className="more">Request documents <ArrowRight size={16} /></Link>
            <Link to="/wholesale" className="qp-ghost">Become a dealer</Link>
          </div>
        </div>
      </section>
      {open && <Viewer cert={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
