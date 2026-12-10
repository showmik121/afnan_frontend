import { useState } from 'react';
import { Link } from 'react-router-dom';
import { imgFor, sizeLabel, tk } from '../data/products.js';
import CardDecor from './CardDecor.jsx';
import { Plus } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';

// Product tile: pastel panel in the product colour with a botanical backdrop behind the pack.
export default function ProductCard({ p, s }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const key = `${p.id}-${s.g}`;

  const onAdd = () => {
    add(key);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="pill">
      <Link to={`/product/${p.id}/${s.g}`} className="pill-shape" style={{ background: p.bg }} aria-label={`${p.name} ${sizeLabel(s)}`}>
        <CardDecor kind={p.decor} color={p.accent} />
        <span className={`pill-tag${s.bulk ? ' dark' : ''}`}>{s.bulk ? '1 kg pack' : `${s.g} g`}</span>
        <img className={s.bulk ? 'kg' : ''} src={imgFor(p, s)} alt="" loading="lazy" />
      </Link>
      <div className="pill-row">
        <div>
          <Link to={`/product/${p.id}/${s.g}`} className="pill-name">{p.name}</Link>
          <div className="pill-bn">{p.bn}</div>
          <div className="pill-price">{tk(s.price)}</div>
        </div>
        <button className={`pill-add${added ? ' done' : ''}`} onClick={onAdd} aria-label={`Add ${p.name} ${sizeLabel(s)} to cart`}>
          {added ? '✓' : <Plus size={18} />}
        </button>
      </div>
    </article>
  );
}
