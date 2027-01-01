import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { packFor } from '../data/products.js';
import { useProducts } from '../data/catalogue.jsx';

// Cut-out ingredients that surround the packs, by the product's decor.
const BITS = {
  tea: ['g-leaf-a', 'g-mint', 'g-leaf-c'],
  milk: ['g-leaf-a', 'g-leaf-b', 'g-leaf-d'],
  coffee: ['g-bean-3a', 'g-bean-1', 'g-bean-3b'],
  orange: ['g-orange-a', 'g-mint', 'g-orange-b'],
  mango: ['g-mint', 'g-leaf-e', 'g-leaf-d'],
};
const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

export default function Hero() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(() => !calm());
  const [hold, setHold] = useState(false);
  const x0 = useRef(null);
  const { products } = useProducts();
  const N = products.length;
  const p = products[i % N]; // the list can shrink when the database one arrives

  useEffect(() => {
    if (!play || hold) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % N), 4200);
    return () => clearInterval(t);
  }, [play, hold, N]);

  const pick = (k) => { setPlay(false); setI((k + N) % N); };
  const swipeEnd = (e) => {
    if (x0.current === null) return;
    const dx = e.changedTouches[0].clientX - x0.current;
    x0.current = null;
    if (Math.abs(dx) > 40) pick(i + (dx < 0 ? 1 : -1));
  };

  return (
    <>
      <section className="hx" id="home" data-f={p.id}>
        <span className="hx-word" key={`w-${p.id}`} aria-hidden="true">{p.heroWord}</span>
        <div className="cl-wrap hx-in">
          <div className="hx-copy">
            <p className="hx-eye">Made in Gazipur</p>
            <h1>A happy cup in 30 seconds</h1>
            <p>Tea, coffee and fruit drinks in one small sachet. Just add water.</p>
            <div className="hx-cta">
              <Link to="/products" className="cl-btn sun">Explore flavours</Link>
              <Link to="/wholesale" className="cl-btn rim">Become a dealer</Link>
            </div>
          </div>

          <div
            className="hx-stage"
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
            onTouchEnd={swipeEnd}
          >
            <div className="hx-bits" key={p.id} aria-hidden="true">
              {(BITS[p.decor] || []).map((b) => <img key={b} src={`/img/${b}.webp`} alt="" />)}
            </div>
            {products.map((q, k) => {
              const d = ((k - i + N + 2) % N) - 2;
              return (
                <button
                  key={q.id} type="button" className="hx-pack" aria-label={`Show ${q.name}`} aria-pressed={k === i}
                  style={{ '--o': d, '--a': Math.abs(d), zIndex: 5 - Math.abs(d) }} onClick={() => pick(k)}
                >
                  <img src={packFor(q)} alt="" width="300" height="1159" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="cl-wrap hx-bar">
          <Link to={`/products/${p.id}`} className="hx-name">{p.name}<span aria-hidden="true">→</span></Link>
          <div className="hx-ctl">
            <button type="button" aria-label="Previous flavour" onClick={() => pick(i - 1)}>←</button>
            <button type="button" aria-label={play ? 'Pause flavours' : 'Play flavours'} onClick={() => setPlay(!play)}><i className={play ? 'pause' : 'play'} /></button>
            <button type="button" aria-label="Next flavour" onClick={() => pick(i + 1)}>→</button>
          </div>
        </div>
      </section>
      <div className="mq" aria-hidden="true">
        <div>{[0, 1, 2, 3].map((n) => <span key={n}>Tear <i /> Pour <i /> Stir <i /> Sip happy <i /> </span>)}</div>
      </div>
    </>
  );
}
