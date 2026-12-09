import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { SectionHead } from '../components/Blocks.jsx';
import { ArrowRight, Check } from '../components/Icons.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';

export default function Quality() {
  useReveal([]);
  return (
    <>
      <PageHero title="Quality & safety" sub="What you can check on every Affan pack before you buy." crumbs={[['About us', '/about'], ['Quality & safety']]} />

      <section className="section">
        <div className="wrap split">
          <div className="reveal">
            <div className="eyebrow">On every pack</div>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,38px)', marginBottom: 20 }}>Everything you need to know is printed on the sachet.</h2>
            <ul className="checks">
              <li><Check size={18} /><span><b>Full ingredient list</b> in both English and Bangla.</span></li>
              <li><Check size={18} /><span><b>Directions for use</b> with the exact amount of water for each size.</span></li>
              <li><Check size={18} /><span><b>Batch number, manufacturing date and expiry date</b> on every pack.</span></li>
              <li><Check size={18} /><span><b>Net weight and maximum retail price (MRP)</b> printed clearly.</span></li>
              <li><Check size={18} /><span><b>Manufacturer details:</b> Affan Food &amp; Beverage, Tengra, Sreepur, Gazipur.</span></li>
            </ul>
          </div>
          <div className="reveal" style={{ background: 'var(--cream)', borderRadius: 'var(--radius-lg)', height: 400, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 12, overflow: 'hidden', paddingTop: 30 }} aria-hidden="true">
            {PRODUCTS.slice(0, 3).map((p, k) => <img key={p.id} src={imgFor(p)} alt="" style={{ height: '92%', width: 'auto', transform: `rotate(${[-8, 0, 8][k]}deg) translateY(${[24, 0, 24][k]}px)`, filter: 'drop-shadow(0 20px 18px rgba(0,0,0,.2))' }} />)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="Know your premix" title="Ingredients by product" sub="Taken directly from the printed pack. See each product page for the full details and Bangla text." />
          <div className="grid g2">
            {PRODUCTS.map((p) => (
              <div className="card reveal" key={p.id} style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                <div style={{ width: 64, height: 84, borderRadius: 12, background: p.bg, display: 'grid', placeItems: 'center', flex: 'none' }}><img src={imgFor(p)} alt="" style={{ height: 74, transform: 'rotate(-8deg)' }} /></div>
                <div>
                  <h3 style={{ fontSize: 17 }}>{p.name}</h3>
                  <p style={{ fontSize: 14, marginTop: 6 }}>{p.ing}</p>
                  <Link to={`/product/${p.id}`} className="link-arrow" style={{ marginTop: 10, fontSize: 14 }}>Product details <ArrowRight size={14} /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
