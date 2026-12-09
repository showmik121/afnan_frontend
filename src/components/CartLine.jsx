import { Close } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { imgFor, sizeLabel, tk } from '../data/products.js';

export default function CartLine({ line: l }) {
  const { setQty, remove } = useCart();
  return (
    <div className="line">
      <div className="line-img" style={{ background: l.p.bg }}><img src={imgFor(l.p, l.s)} alt="" /></div>
      <div className="line-meta">
        <b>{l.p.name}</b>
        <span>{sizeLabel(l.s)} · {tk(l.s.price)}</span>
        <div className="mini-qty">
          <button onClick={() => setQty(l.key, l.q - 1)} aria-label={`Decrease ${l.p.name}`}>−</button>
          <span>{l.q}</span>
          <button onClick={() => setQty(l.key, l.q + 1)} aria-label={`Increase ${l.p.name}`}>+</button>
        </div>
      </div>
      <div className="line-r">
        <button className="rm" onClick={() => remove(l.key)} aria-label={`Remove ${l.p.name}`}><Close size={16} /></button>
        <b>{tk(l.s.price * l.q)}</b>
      </div>
    </div>
  );
}
