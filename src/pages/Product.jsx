import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Bouquet from '../components/Bouquet.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { Check } from '../components/Icons.jsx';
import { CATEGORY_LABEL, COMPANY, PRODUCTS, byId, imgFor, sizeLabel, tk } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import useTheme from '../hooks/useTheme.js';
import NotFound from './NotFound.jsx';

export default function Product() {
  const { id, size } = useParams();
  const p = byId(id);
  const nav = useNavigate();
  const { add } = useCart();
  useTheme(p);

  const defaultSize = useMemo(() => {
    if (!p) return null;
    return p.sizes.find((x) => String(x.g) === String(size)) || p.sizes.find((x) => x.g === 14) || p.sizes[0];
  }, [p, size]);
  const [s, setS] = useState(defaultSize);
  const [q, setQ] = useState(1);
  const [added, setAdded] = useState(false);
  useEffect(() => { setS(defaultSize); setQ(1); }, [defaultSize]);

  if (!p || !s) return <NotFound />;

  const key = `${p.id}-${s.g}`;
  const sachets = p.sizes.filter((x) => !x.bulk);
  const hasBulk = p.sizes.some((x) => x.bulk);
  const howEn = sachets.length > 1
    ? `Pour ${p.name} into a cup. Add ${sachets.map((x) => `${x.ml} ml of water to ${x.g} g`).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Stir well and enjoy.`
    : `Pour one ${sachets[0].g} g sachet into a cup, mix with ${sachets[0].ml} ml of hot water, stir well and drink.`;

  const spec = [
    ['Brand', <>{p.brand} <span className="bn" style={{ fontWeight: 500, color: 'var(--muted)' }}>({p.bnBrand})</span></>],
    ['Product', p.name],
    ['Type', p.type],
    ['Category', CATEGORY_LABEL[p.cat]],
    ['Net weight', p.sizes.map((x) => (x.bulk ? '1 kg' : `${x.g} g`)).join(' · ')],
    ['Pack', `Single-cup stick sachet${hasBulk ? ' · 1 kg pack' : ''}`],
    ['Key ingredients', p.chips.join(', ')],
    ['Made in', 'Bangladesh'],
    ['Manufacturer', `${COMPANY.name}, Tengra, Sreepur, Gazipur`],
  ];

  const onAdd = () => { add(key, q); setAdded(true); setTimeout(() => setAdded(false), 1400); };
  const onBuy = () => { add(key, q, { silent: true }); nav('/checkout'); };

  return (
    <div className="wrap page-top">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{p.name}</span></nav>

      <div className="pd">
        <div className="pd-stage" style={{ background: p.bg }}>
          <div className="w" aria-hidden="true" style={{ color: p.deep }}>{p.word}</div>
          <div className="pk">
            {s.bulk
              ? <img className="kg kg-in" src={imgFor(p, s)} alt={`${p.name} 1 kg pack`} />
              : <Bouquet product={p} selected={s.g} />}
          </div>
        </div>

        <div className="pd-info">
          <div className="eyebrow" style={{ color: p.deep }}>{p.collection}</div>
          <h1>{p.name}</h1>
          <div className="bn-name" style={{ color: p.deep }}>{p.bn}</div>
          <p className="lead">{p.desc}</p>
          <div className="pd-price"><span>{tk(s.price * q)}</span><small>{q > 1 ? `${tk(s.price)} each` : sizeLabel(s)}</small></div>

          <span className="lbl">Choose size</span>
          <div className="sizes" role="radiogroup" aria-label="Size">
            {p.sizes.map((x) => (
              <button key={x.g} role="radio" aria-checked={x === s} className={x === s ? 'on' : ''} onClick={() => setS(x)}>
                <b>{x.bulk ? '1 kg' : `${x.g} g`}</b>
                <span>{x.bulk ? 'Wholesale pack' : `${x.ml} ml ${x.hot ? 'hot ' : ''}water`}</span>
              </button>
            ))}
          </div>

          <div className="buy-row">
            <div className="qty">
              <button onClick={() => setQ(Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span aria-live="polite">{q}</span>
              <button onClick={() => setQ(q + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn btn-ghost" onClick={onAdd}>{added ? 'Added ✓' : 'Add to cart'}</button>
            <button className="btn btn-accent" onClick={onBuy} style={{ background: p.deep, boxShadow: `0 14px 30px -12px ${p.deep}` }}>Buy now</button>
          </div>
          <div className="perks">
            <span><Check size={16} />Cash on delivery</span>
            <span><Check size={16} />bKash &amp; Nagad</span>
            <span><Check size={16} />Delivery across Bangladesh</span>
          </div>
        </div>
      </div>

      <section className="pdx" aria-labelledby="pdxH">
        <div className="sec-head" style={{ marginBottom: 28 }}>
          <div><div className="eyebrow">Product details</div><h2 id="pdxH" style={{ fontSize: 'clamp(28px,3.4vw,46px)' }}>Everything about {p.name}</h2></div>
        </div>
        <p className="pdx-about">{p.about}</p>
        <div className="pdx-grid">
          <div className="panel">
            <h3 className="pdx-h">Specifications</h3>
            <dl className="spec">{spec.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <div className="panel">
            <h3 className="pdx-h">Size guide</h3>
            <div className="tscroll">
              <table className="szt">
                <thead><tr><th>Size</th><th>Water</th><th>Makes</th><th className="n">Price</th></tr></thead>
                <tbody>
                  {p.sizes.map((x) => (
                    <tr key={x.g} className={x === s ? 'on' : ''}>
                      <td>{sizeLabel(x)}</td>
                      <td>{x.bulk ? 'As per cup size' : `${x.ml} ml${x.hot ? ' hot' : ''}`}</td>
                      <td>{x.bulk ? '50–83 cups' : '1 cup'}</td>
                      <td className="n">{tk(x.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pdx-note">Batch no., manufacturing date, expiry date, net weight and maximum retail price are printed on every pack.</p>
          </div>
        </div>
        <div className="pdx-grid" style={{ marginTop: 18 }}>
          <div className="panel">
            <h3 className="pdx-h">Ingredients</h3><p>{p.ing}</p>
            <h3 className="pdx-h" style={{ marginTop: 22 }}>Direction of use</h3><p>{howEn}</p>
          </div>
          <div className="panel bn" lang="bn">
            <h3 className="pdx-h">উপকরণ</h3><p>{p.bnIng}</p>
            <h3 className="pdx-h" style={{ marginTop: 22 }}>ব্যবহার নির্দেশিকা</h3><p>{p.bnHow}</p>
          </div>
        </div>
      </section>

      <div className="sec" style={{ paddingBottom: 40 }}>
        <div className="sec-head"><div><div className="eyebrow">Pairs well with</div><h2 style={{ fontSize: 'clamp(28px,3vw,42px)' }}>You may also like</h2></div></div>
        <div className="grid" id="related">
          {PRODUCTS.filter((x) => x !== p).slice(0, 4).map((o) => <ProductCard key={o.id} p={o} s={o.sizes[0]} />)}
        </div>
      </div>
    </div>
  );
}
