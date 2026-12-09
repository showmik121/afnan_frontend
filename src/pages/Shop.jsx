import { useNavigate, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { SKUS } from '../data/products.js';

const FILTERS = [['all', 'All products'], ['tea', 'Tea'], ['coffee', 'Coffee'], ['drink', 'Drinks'], ['bulk', '1 kg packs']];

export default function Shop() {
  const { filter = 'all' } = useParams();
  const nav = useNavigate();
  const list = SKUS.filter((x) => filter === 'all' || (filter === 'bulk' ? x.s.bulk : x.p.cat === filter && !x.s.bulk));

  return (
    <>
      <PageHero title="Shop" sub="Order online with cash on delivery, bKash or Nagad." crumbs={[['Shop']]} />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 28 }}>
            <div className="tabs" role="tablist" aria-label="Filter products">
              {FILTERS.map(([k, l]) => (
                <button key={k} role="tab" aria-selected={k === filter} className={k === filter ? 'on' : ''}
                  onClick={() => nav(k === 'all' ? '/shop' : `/shop/${k}`, { replace: true })}>{l}</button>
              ))}
            </div>
            <span style={{ color: 'var(--muted)', fontSize: 14 }}>Showing {list.length} products</span>
          </div>
          <div className="pill-grid">
            {list.map((x) => <ProductCard key={x.key} p={x.p} s={x.s} />)}
          </div>
        </div>
      </section>
    </>
  );
}
