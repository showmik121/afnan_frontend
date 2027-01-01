import { Link } from 'react-router-dom';
import { CATEGORY_LABEL, imgFor, tk } from '../data/products.js';

export default function ProductCard({ p }) {
  const from = Math.min(...p.sizes.map((z) => z.price));
  return (
    <Link to={`/products/${p.id}`} className="cl-card" data-c={p.cat} style={{ '--acc': p.accent }}>
      <span className="cl-card-img" style={{ '--bg': p.bg }}><img src={p.scene || imgFor(p)} alt={`${p.name} packs`} loading="lazy" /></span>
      <span className="cl-card-line">{CATEGORY_LABEL[p.cat]}</span>
      <h3>{p.name}</h3>
      <p>{p.desc}</p>
      <span className="cl-card-foot"><b>From {tk(from)}</b><span className="cl-btn sm">Discover</span></span>
    </Link>
  );
}
