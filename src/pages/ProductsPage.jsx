import { useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import ProductCard from '../components/ProductCard.jsx';
import useReveal from '../hooks/useReveal.js';
import { useProducts } from '../data/catalogue.jsx';

const CATS = [['all', 'All'], ['tea', 'Tea'], ['coffee', 'Coffee'], ['drink', 'Drinks']];

export default function ProductsPage() {
  useReveal([]);
  const [sp] = useSearchParams();
  const [cat, setCat] = useState('all');
  const { products } = useProducts();
  const old = sp.get('p');
  if (old && products.some((x) => x.id === old)) return <Navigate to={`/products/${old}`} replace />;
  const shown = products.filter((x) => cat === 'all' || x.cat === cat);
  return (
    <div className="page">
      <PageHead title="Our products" sub="Tea, coffee and fruit drinks in a sachet. Choose one to see what is inside and how to make it." crumb={false} />
      <section className="cl-sec" id="products">
        <div className="cl-wrap">
          <div className="cl-filter" role="group" aria-label="Filter by type">
            {CATS.map(([k, l]) => (
              <button key={k} className={cat === k ? 'on' : ''} aria-pressed={cat === k} onClick={() => setCat(k)}>{l}</button>
            ))}
          </div>
          <div className="cl-grid">
            {shown.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
