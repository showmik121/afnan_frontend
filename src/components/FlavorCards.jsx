import { Link } from 'react-router-dom';
import CardDecor from './CardDecor.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';

// "Shop by flavor" row: pastel card, name top-left, link underneath, big pack bottom-right, botanicals bottom-left.
export default function FlavorCards() {
  return (
    <div className="flv-grid">
      {PRODUCTS.map((p) => {
        const [first, ...rest] = p.name.split(' ');
        return (
          <Link key={p.id} to={`/product/${p.id}`} className="flv reveal" style={{ background: p.bg, '--deep': p.deep }}>
            <CardDecor kind={p.decor} color={p.accent} />
            <div className="flv-tx">
              <h3>{first}<br />{rest.join(' ')}</h3>
              <span className="flv-link">Shop now <i>→</i></span>
            </div>
            <img src={imgFor(p)} alt={`${p.name} sachet`} loading="lazy" />
          </Link>
        );
      })}
    </div>
  );
}
