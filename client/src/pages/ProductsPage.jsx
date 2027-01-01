import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { SkuCard } from '../components/Shop.jsx';
import { PRODUCTS, SKUS, findSkus } from '../data/products.js';

const CATS = [['', 'All products'], ['tea', 'Tea'], ['coffee', 'Coffee'], ['drink', 'Fruit drinks'], ['bulk', '1 kg packs']];
const SORT = { '': null, low: (a, b) => a.s.price - b.s.price, high: (a, b) => b.s.price - a.s.price };

export default function ProductsPage() {
  const [sp] = useSearchParams();
  const [sort, setSort] = useState('');
  const old = sp.get('p');
  if (old && PRODUCTS.some((x) => x.id === old)) return <Navigate to={`/products/${old}`} replace />;
  const q = (sp.get('q') || '').trim();
  const cat = CATS.some(([k]) => k === sp.get('cat')) ? sp.get('cat') : '';
  let shown = q ? findSkus(q) : SKUS.filter(({ p, s }) => !cat || (cat === 'bulk' ? s.bulk : p.cat === cat));
  if (SORT[sort]) shown = [...shown].sort(SORT[sort]);
  const title = q ? `Results for “${q}”` : cat ? CATS.find(([k]) => k === cat)[1] : 'Our products';

  return (
    <div className="page cl-wrap sh-list" id="products">
      <nav aria-label="Categories">
        <h2>Categories</h2>
        {CATS.map(([k, l]) => <Link key={l} to={k ? `/products?cat=${k}` : '/products'} className={!q && k === cat ? 'on' : ''} aria-current={!q && k === cat ? 'page' : undefined}>{l}</Link>)}
      </nav>
      <div>
        <header>
          <h1>{title}</h1>
          <label>Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></label>
        </header>
        {shown.length
          ? <div className="sh-grid">{shown.map((k) => <SkuCard key={k.key} sku={k} />)}</div>
          : <p className="sh-empty">Nothing matches “{q}”. Try Tension, Kara, Fu, orange or mango, or <Link to="/contact">ask us</Link>.</p>}
      </div>
    </div>
  );
}
