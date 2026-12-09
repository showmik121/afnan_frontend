import { useState } from 'react';
import { Link } from 'react-router-dom';
import { imgFor, sizeLabel, tk } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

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
    <article className="pcard">
      <Link to={`/product/${p.id}/${s.g}`} className="img" style={{ background: p.bg }} aria-label={`${p.name} ${sizeLabel(s)}`}>
        <span className={`tag${s.bulk ? ' red' : ''}`}>{s.bulk ? 'Wholesale · 1 kg' : `${s.g} g`}</span>
        <img className={s.bulk ? 'kg' : ''} src={imgFor(p, s)} alt="" loading="lazy" />
      </Link>
      <div className="body">
        <h3><Link to={`/product/${p.id}/${s.g}`}>{p.name}</Link></h3>
        <div className="bn">{p.bn}</div>
        <div className="foot">
          <div className="price">{tk(s.price)}<small>{sizeLabel(s)}</small></div>
          <button className={`add-btn${added ? ' done' : ''}`} onClick={onAdd} aria-label={`Add ${p.name} ${sizeLabel(s)} to cart`}>
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
