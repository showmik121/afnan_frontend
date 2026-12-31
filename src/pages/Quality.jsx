import { useEffect, useState } from 'react';
import { Close } from '../components/Icons.jsx';
import { CERTS } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';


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

function Card({ c }) {
  return (
    <>
      <span className="qp-ic"><img src={c.logo} alt={`${c.title} logo`} width="40" height="40" loading="lazy" /></span>
      <h3>{c.title}</h3>
      <p className="qp-iss">{c.issuer}</p>
      <span className="qp-st"><i /> Active</span>
    </>
  );
}

export default function Quality() {
  useReveal([]);
  const [open, setOpen] = useState(null);
  return (
    <div className="page">
      <section className="sx sx-paper qp" id="quality">
        <div className="wrap">
          <header className="qp-head reveal">
            <h1>Licences and certificates</h1>
            <p>The registrations Affan Food &amp; Beverage needs to make and sell food in Bangladesh.</p>
          </header>

          {CERTS.map((g) => (
            <div className="qp-grp reveal" key={g.group}>
              <h2><span>{g.group}</span></h2>
              <ul className="qp-grid">
                {g.items.map((c) => {
                  return (
                    <li key={c.id}>
                      {c.file
                        ? <button className="qp-c" onClick={() => setOpen(c)} aria-label={`View ${c.title}`}><Card c={c} /></button>
                        : <div className="qp-c"><Card c={c} /></div>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {open && <Viewer cert={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
