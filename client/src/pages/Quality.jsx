import { useEffect, useState } from 'react';
import { Check, Close } from '../components/Icons.jsx';
import { useSettings } from '../data/settings.jsx';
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
  const groups = useSettings().certs.filter((g) => g.items.length);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="page">
      <section className="sx sx-paper qp" id="quality">
        <div className="wrap">
          <header className="qp-head reveal">
            <span className="ap-kicker">Licences &amp; certificates</span>
            <h1>Licensed. Certified. Trusted.</h1>
            <p>Affan Food &amp; Beverage holds the trade, tax and quality registrations required to make and sell food in Bangladesh. Every document is active and up to date.</p>
            <ul className="qp-pills" aria-label="Summary">
              <li><Check size={15} /> {total} documents</li>
              <li><Check size={15} /> All active</li>
            </ul>
          </header>

          {groups.map((g) => (
            <div className="qp-grp reveal" key={g.group}>
              <h2><i className="qp-dot" /><span>{g.group}</span><em>{g.items.length} {g.items.length === 1 ? 'doc' : 'docs'}</em></h2>
              <ul className="qp-grid">
                {g.items.map((c) => {
                  return (
                    <li key={c.id}>
                      {/\.pdf$/i.test(c.file)
                        ? <a className="qp-c" href={c.file} target="_blank" rel="noreferrer" aria-label={`View ${c.title} (PDF)`}><Card c={c} /></a>
                        : c.file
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
