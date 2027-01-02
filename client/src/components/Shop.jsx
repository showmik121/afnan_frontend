import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bag, Close } from './Icons.jsx';
import { CARTON, cardImg, imgFor, isCarton, sizeLabel, tk, unitLabel, unitNoun, unitPrice } from '../data/products.js';
import { useCart } from '../context/Cart.jsx';

export function Stepper({ n, onChange, label, unit }) {
  return (
    <span className="sh-step" role="group" aria-label={`Quantity, ${label}`}>
      <button type="button" aria-label={`One less ${label}`} onClick={() => onChange(n - 1)}>−</button>
      <output>{n}{unit ? <i>{unit}{n === 1 ? '' : 's'}</i> : null}</output>
      <button type="button" aria-label={`One more ${label}`} onClick={() => onChange(n + 1)}>+</button>
    </span>
  );
}

export function AddButton({ sku }) {
  const { qtyOf, add, set } = useCart();
  const n = qtyOf(sku.key);
  const carton = isCarton(sku.s);
  const label = `${sku.p.name} ${sizeLabel(sku.s)}, ${unitNoun(sku.s)}`;
  if (n) return <Stepper n={n} label={label} unit={unitNoun(sku.s)} onChange={(v) => set(sku.key, v)} />;
  return (
    <button type="button" className="sh-add" aria-label={`Add one ${label} to cart`} onClick={() => add(sku.key)}>
      <Bag size={16} /> {carton ? 'Add carton' : 'Add to cart'}
    </button>
  );
}

export function BuyNow({ sku }) {
  const { qtyOf, add } = useCart();
  const go = useNavigate();
  return <button type="button" className="sh-buy" aria-label={`Buy one ${unitNoun(sku.s)} of ${sku.p.name} ${sizeLabel(sku.s)} now`} onClick={() => { if (!qtyOf(sku.key)) add(sku.key); go('/checkout'); }}>Buy now</button>;
}

/* The price a buyer pays, with the arithmetic that produced it right under it.
   A shop owner should never have to work out what a carton costs. */
export function PriceBlock({ s, big }) {
  if (!isCarton(s)) {
    return (
      <div className={`sh-price${big ? ' big' : ''}`}>
        <b>{tk(s.price)}</b><span>one {s.g / 1000} kg bag</span>
      </div>
    );
  }
  return (
    <div className={`sh-price${big ? ' big' : ''}`}>
      <b>{tk(unitPrice(s))}</b><span>{unitLabel(s)}</span>
      <p className="sh-math"><i>{CARTON}</i> sachets <em>×</em> <i>{tk(s.price)}</i> each</p>
    </div>
  );
}

export function SkuCard({ sku }) {
  const { p, s } = sku;
  return (
    <article className="sh-card">
      <Link to={`/products/${p.id}?size=${s.g}`} className="sh-card-img"><img src={cardImg(p, s)} alt={`${p.name}, ${sizeLabel(s)}`} loading="lazy" /></Link>
      <h3><Link to={`/products/${p.id}?size=${s.g}`}>{p.name}</Link></h3>
      <p>{sizeLabel(s)}</p>
      <PriceBlock s={s} />
      <AddButton sku={sku} />
    </article>
  );
}

export function WideCard({ sku, photo }) {
  const { p, s } = sku;
  return (
    <article className="sh-wide">
      <Link to={`/products/${p.id}?size=${s.g}`} className={`sh-wide-img${photo ? '' : ' cut'}`}><img src={photo || cardImg(p, s)} alt={`${p.name}, ${sizeLabel(s)}`} loading="lazy" /></Link>
      <div>
        <h3><Link to={`/products/${p.id}?size=${s.g}`}>{p.name}</Link></h3>
        <p>{p.type}, {sizeLabel(s)}</p>
        <PriceBlock s={s} />
        <div className="sh-acts"><AddButton sku={sku} /><BuyNow sku={sku} /></div>
      </div>
    </article>
  );
}

// Section title with arrows over a sideways-scrolling row.
export function Row({ title, to, children }) {
  const ref = useRef(null);
  const move = (d) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section className="sh-sec">
      <div className="cl-wrap">
        <header className="sh-head">
          <h2>{title}</h2>
          <span>
            {to && <Link to={to}>View all</Link>}
            <button type="button" aria-label={`Scroll ${title} back`} onClick={() => move(-1)}><ArrowLeft size={17} /></button>
            <button type="button" aria-label={`Scroll ${title} forward`} onClick={() => move(1)}><ArrowRight size={17} /></button>
          </span>
        </header>
        <div className="sh-row" ref={ref}>{children}</div>
      </div>
    </section>
  );
}

export function CartLines() {
  const { items, set } = useCart();
  return (
    <ul className="sh-lines">
      {items.map(({ p, s, key, n }) => (
        <li key={key}>
          <img src={imgFor(p, s)} alt="" />
          <div>
            <b>{p.name}</b>
            <small>{isCarton(s) ? `${unitLabel(s)} · ${CARTON} × ${sizeLabel(s)} at ${tk(s.price)}` : sizeLabel(s)} — {tk(unitPrice(s))} each</small>
            <Stepper n={n} unit={unitNoun(s)} label={`${p.name} ${sizeLabel(s)}, ${unitNoun(s)}`} onChange={(v) => set(key, v)} />
          </div>
          <strong>{tk(unitPrice(s) * n)}</strong>
        </li>
      ))}
    </ul>
  );
}

export function CartDrawer() {
  const { open, setOpen, count, total } = useCart();
  const close = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const back = document.activeElement;
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    close.current?.focus();
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = ''; back?.focus?.(); };
  }, [open, setOpen]);

  return (
    <>
      <button type="button" className="sh-float" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
        <Bag size={22} /><span>{count} {count === 1 ? 'item' : 'items'}</span><b>{tk(total)}</b>
      </button>
      {open && (
        <div className="sh-dim" onClick={() => setOpen(false)}>
          <aside className="sh-drawer" role="dialog" aria-modal="true" aria-label="Your cart" onClick={(e) => e.stopPropagation()}>
            <header><h2>Your cart</h2><button ref={close} type="button" onClick={() => setOpen(false)} aria-label="Close cart"><Close size={20} /></button></header>
            {count ? <CartLines /> : <p className="sh-empty">Your cart is empty. <Link to="/products" onClick={() => setOpen(false)}>See the products</Link></p>}
            {count > 0 && (
              <footer>
                <p><span>Total</span><b>{tk(total)}</b></p>
                <Link to="/checkout" className="cl-btn" onClick={() => setOpen(false)}>Place order</Link>
              </footer>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
