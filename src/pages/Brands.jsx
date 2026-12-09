import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Bouquet from '../components/Bouquet.jsx';
import { DealerBand } from '../components/Blocks.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { PRODUCTS, tk } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';

export default function Brands() {
  useReveal([]);
  return (
    <>
      <PageHero title="Our brands" sub="Four brands, five flavours — tea, coffee and drink premixes for every taste." crumbs={[['Our brands']]} />
      <section className="section">
        <div className="wrap" style={{ display: 'grid', gap: 28 }}>
          {PRODUCTS.map((p, i) => {
            const from = Math.min(...p.sizes.map((s) => s.price));
            return (
              <article key={p.id} className="reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: '#fff' }}>
                <div style={{ background: p.bg, height: 380, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '28px 20px 16px', order: i % 2 ? 2 : 0 }}>
                  <div style={{ height: '100%', aspectRatio: '.95' }}><Bouquet product={p} /></div>
                </div>
                <div style={{ padding: 'clamp(24px,4vw,48px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div className="eyebrow">{p.collection}</div>
                  <h2 style={{ fontSize: 'clamp(26px,3vw,36px)' }}>{p.name}</h2>
                  <div className="bn" style={{ color: 'var(--red)', fontWeight: 600, fontSize: 19, marginTop: 4 }}>{p.bn}</div>
                  <p style={{ color: 'var(--muted)', margin: '14px 0 18px', lineHeight: 1.7 }}>{p.about}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
                    {p.sizes.map((s) => <span key={s.g} style={{ border: '1px solid var(--line)', borderRadius: 999, padding: '6px 12px', fontSize: 13, fontWeight: 600, color: 'var(--navy)' }}>{s.bulk ? '1 kg pack' : `${s.g} g sachet`}</span>)}
                  </div>
                  <div className="cta-row" style={{ alignItems: 'center' }}>
                    <Link to={`/product/${p.id}`} className="btn btn-primary">View product <ArrowRight size={16} /></Link>
                    <span style={{ color: 'var(--muted)', fontSize: 14 }}>From <b style={{ color: 'var(--navy)' }}>{tk(from)}</b></span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap"><DealerBand /></div></section>
    </>
  );
}
