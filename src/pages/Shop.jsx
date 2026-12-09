import { useNavigate, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { PRODUCTS, SKUS } from '../data/products.js';
import useTheme from '../hooks/useTheme.js';

const FILTERS = [['all', 'All'], ['tea', 'Tea'], ['coffee', 'Coffee'], ['drink', 'Drinks'], ['bulk', '1 kg packs']];

export default function Shop() {
  const { filter = 'all' } = useParams();
  const nav = useNavigate();
  useTheme(PRODUCTS[0]);

  const list = SKUS.filter((x) => filter === 'all' || (filter === 'bulk' ? x.s.bulk : x.p.cat === filter && !x.s.bulk));

  return (
    <section>
      <div className="wrap page-top">
        <div className="shop-hero">
          <div><div className="eyebrow">Shop</div><h1>All premixes</h1></div>
          <div className="filters" role="tablist" aria-label="Filter products">
            {FILTERS.map(([k, l]) => (
              <button key={k} role="tab" aria-selected={k === filter} className={k === filter ? 'on' : ''}
                onClick={() => nav(k === 'all' ? '/shop' : `/shop/${k}`, { replace: true })}>{l}</button>
            ))}
          </div>
        </div>
        <p className="shop-count">{list.length} products</p>
        <div className="grid" key={filter}>
          {list.map((x, i) => <ProductCard key={x.key} p={x.p} s={x.s} index={i} />)}
        </div>
      </div>
      <div style={{ height: 100 }} />
    </section>
  );
}
