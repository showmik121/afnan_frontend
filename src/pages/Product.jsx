import { useEffect, useMemo, useState } from 'react';
import CardDecor from '../components/CardDecor.jsx';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Bouquet from '../components/Bouquet.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { SectionHead } from '../components/Blocks.jsx';
import { Check } from '../components/Icons.jsx';
import { CATEGORY_LABEL, COMPANY, PRODUCTS, byId, imgFor, sizeLabel, tk } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import NotFound from './NotFound.jsx';

export default function Product() {
  const { id, size } = useParams();
  const p = byId(id);
  const nav = useNavigate();
  const { add } = useCart();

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
    ['Brand', `${p.brand} (${p.bnBrand})`], ['Product', p.name], ['Type', p.type], ['Category', CATEGORY_LABEL[p.cat]],
    ['Net weight', p.sizes.map((x) => (x.bulk ? '1 kg' : `${x.g} g`)).join(' · ')],
    ['Pack', `Single-cup stick sachet${hasBulk ? ' · 1 kg pack' : ''}`],
    ['Made in', 'Bangladesh'], ['Manufacturer', `${COMPANY.name}, Tengra, Sreepur, Gazipur`],
  ];

  const onAdd = () => { add(key, q); setAdded(true); setTimeout(() => setAdded(false), 1400); };
  const onBuy = () => { add(key, q, { silent: true }); nav('/checkout'); };

  return (
    <>
      <section style={{ background: 'var(--cream)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ paddingTop: 16, paddingBottom: 16 }}>
          <nav className="crumbs" aria-label="Breadcrumb" style={{ margin: 0 }}>
            <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/brands">Our brands</Link><span aria-hidden="true">/</span><span aria-current="page">{p.name}</span>
          </nav>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap pd">
          <div className="pd-stage" style={{ background: p.bg }}>
            <CardDecor kind={p.decor} color={p.accent} />
            {s.bulk ? <img className="kg" src={imgFor(p, s)} alt={`${p.name} 1 kg pack`} /> : <div className="bqw"><Bouquet product={p} selected={s.g} /></div>}
          </div>
          <div className="pd-info">
            <div className="eyebrow">{p.collection}</div>
            <h1>{p.name}</h1>
            <div className="bn-name" style={{ color: 'var(--red)' }}>{p.bn}</div>
            <p className="lead">{p.desc}</p>
            <div className="pd-price">{tk(s.price * q)}<small>{q > 1 ? `${tk(s.price)} each` : sizeLabel(s)}</small></div>

            <span className="lbl">Choose size</span>
            <div className="sizes" role="radiogroup" aria-label="Size">
              {p.sizes.map((x) => (
                <button key={x.g} role="radio" aria-checked={x === s} className={x === s ? 'on' : ''} onClick={() => setS(x)}>
                  <b>{x.bulk ? '1 kg' : `${x.g} g`}</b><span>{x.bulk ? 'Wholesale pack' : `${x.ml} ml ${x.hot ? 'hot ' : ''}water`}</span>
                </button>
              ))}
            </div>
            <div className="buy-row">
              <div className="qty">
                <button onClick={() => setQ(Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                <span aria-live="polite">{q}</span>
                <button onClick={() => setQ(q + 1)} aria-label="Increase quantity">+</button>
              </div>
              <button className="btn btn-outline" onClick={onAdd}>{added ? 'Added ✓' : 'Add to cart'}</button>
              <button className="btn btn-primary" onClick={onBuy}>Buy now</button>
            </div>
            <div className="perks">
              <span><Check size={16} />Cash on delivery</span><span><Check size={16} />bKash &amp; Nagad</span><span><Check size={16} />Delivery across Bangladesh</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="Product details" title={`About ${p.name}`} sub={p.about} />
          <div className="grid g2">
            <div className="panel"><h2>Specifications</h2><dl className="spec">{spec.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
            <div className="panel">
              <h2>Size guide</h2>
              <div className="tscroll">
                <table className="tbl">
                  <thead><tr><th>Size</th><th>Water</th><th>Makes</th><th className="n">Price</th></tr></thead>
                  <tbody>{p.sizes.map((x) => (
                    <tr key={x.g} className={x === s ? 'on' : ''}><td>{sizeLabel(x)}</td><td>{x.bulk ? 'Per cup size' : `${x.ml} ml${x.hot ? ' hot' : ''}`}</td><td>{x.bulk ? '50–83 cups' : '1 cup'}</td><td className="n">{tk(x.price)}</td></tr>
                  ))}</tbody>
                </table>
              </div>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 14 }}>Batch no., manufacturing date, expiry date, net weight and MRP are printed on every pack.</p>
            </div>
            <div className="panel"><h2>Ingredients</h2><p style={{ color: '#3F4854' }}>{p.ing}</p><h2 style={{ marginTop: 22 }}>Direction of use</h2><p style={{ color: '#3F4854' }}>{howEn}</p></div>
            <div className="panel bn" lang="bn"><h2>উপকরণ</h2><p style={{ color: '#3F4854', lineHeight: 1.8 }}>{p.bnIng}</p><h2 style={{ marginTop: 22 }}>ব্যবহার নির্দেশিকা</h2><p style={{ color: '#3F4854', lineHeight: 1.8 }}>{p.bnHow}</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="You may also like" title="More from Affan" link={['Shop all', '/shop']} />
          <div className="pill-grid">
            {PRODUCTS.filter((x) => x !== p).slice(0, 4).map((o) => <ProductCard key={o.id} p={o} s={o.sizes[0]} />)}
          </div>
        </div>
      </section>
    </>
  );
}
