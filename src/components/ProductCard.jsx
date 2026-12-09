import { useState } from 'react';
import { Link } from 'react-router-dom';
import { imgFor, sizeLabel, tk } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ p, s, index = 0 }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const key = `${p.id}-${s.g}`;

  const onAdd = () => {
    add(key);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="card" style={{ animationDelay: `${index * 40}ms` }}>
      <Link to={`/product/${p.id}/${s.g}`} className="card-stage" style={{ background: p.bg, color: p.deep }} aria-label={`${p.name} ${sizeLabel(s)}`}>
        <span className={`tag${s.bulk ? ' dark' : ''}`}>{s.bulk ? 'Wholesale · 1 kg' : `${s.g} g`}</span>
        <span className="w" aria-hidden="true">{p.word}</span>
        <img className={s.bulk ? 'kg' : ''} src={imgFor(p, s)} alt="" loading="lazy" />
      </Link>
      <div className="card-body">
        <h3>{p.name}</h3>
        <div className="bn">{p.bn}</div>
        <div className="card-foot">
          <div className="price">{tk(s.price)}<small>{sizeLabel(s)}</small></div>
          <button className={`add${added ? ' done' : ''}`} onClick={onAdd} aria-label={`Add ${p.name} ${sizeLabel(s)} to cart`}>
            {added ? 'Added ✓' : <>Add <span aria-hidden="true">+</span></>}
          </button>
        </div>
      </div>
    </article>
  );
}
