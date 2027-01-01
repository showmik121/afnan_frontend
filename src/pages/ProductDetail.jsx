import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { CATEGORY_LABEL, imgFor, sizeLabel, tk } from '../data/products.js';
import { useProducts } from '../data/catalogue.jsx';

const packLabel = (z) => (z.bulk ? '1 kg' : `${z.g} g`);

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const p = products.find((x) => x.id === id);
  const [si, setSi] = useState(0);
  // A product added in the admin is unknown until the database list arrives.
  if (!p) return loading ? <div className="page"><p className="cl-wrap" role="status">Loading…</p></div> : <Navigate to="/products" replace />;
  const s = p.sizes[Math.min(si, p.sizes.length - 1)];
  const steps = s.bulk
    ? ['Take one level serving, about 12 to 20 g.', 'Add hot water to a cup and mix in the serving.', 'Stir well and enjoy.']
    : ['Pour the sachet into a cup.', `Add ${s.ml} ml ${s.hot ? 'hot ' : ''}water.`, 'Stir well and enjoy.'];
  const more = products.filter((x) => x.id !== p.id).slice(0, 4);

  return (
    <div className="page" key={p.id}>
      <section className="cl-sec cl-pd">
        <div className="cl-wrap">
          <nav className="cl-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/products">Products</Link><span aria-hidden="true">/</span><span>{p.name}</span>
          </nav>
          <div className="cl-pd-grid">
            <div className="cl-pd-media">
              <div className="cl-pd-img" style={{ '--bg': p.bg, aspectRatio: p.sceneRatio || '4/5' }}>
                <img src={p.scene || imgFor(p)} alt={`${p.name} packs`} />
              </div>
              {p.sizes.length > 1 && (
                <ul className="cl-pd-thumbs" aria-label="Pack sizes">
                  {p.sizes.map((z, i) => (
                    <li key={z.g}>
                      <button className={i === si ? 'on' : ''} onClick={() => setSi(i)} aria-pressed={i === si} aria-label={`${p.name} ${sizeLabel(z)}`}>
                        <img src={imgFor(p, z)} alt="" /><span>{packLabel(z)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="cl-pd-info">
              <span className="cl-kicker">{CATEGORY_LABEL[p.cat]} · {p.collection}</span>
              <h1>{p.name}</h1>
              <p className="cl-bn" lang="bn">{p.bn}</p>
              <p className="cl-lead">{p.about}</p>
              <ul className="cl-chips">{p.chips.map((c) => <li key={c}>{c}</li>)}</ul>

              {p.sizes.length > 1 && (
                <div className="cl-sizes" role="radiogroup" aria-label="Choose pack size">
                  {p.sizes.map((z, i) => (
                    <button key={z.g} role="radio" aria-checked={i === si} className={i === si ? 'on' : ''} onClick={() => setSi(i)}>
                      <b>{packLabel(z)}</b><span>{tk(z.price)}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="cl-price">
                <strong>{tk(s.price)}</strong>
                <span>MRP, {sizeLabel(s)}. {s.bulk ? 'About 50 to 83 cups.' : `Makes 1 cup, ${s.ml} ml.`}</span>
              </div>
              <div className="cl-pd-cta">
                <Link to="/contact" className="cl-btn">Enquire about this</Link>
                <Link to="/wholesale" className="cl-btn ghost">For your shop</Link>
              </div>
              <p className="cl-note">Sample prices. The final MRP is printed on every pack.</p>
            </div>
          </div>

          <div className="cl-facts">
            <div className="cl-fact">
              <h2>What is inside</h2>
              <div>
                <p>{p.ing}</p>
                {p.bnIng && <p lang="bn" className="cl-bn-text">{p.bnIng}</p>}
              </div>
            </div>
            <div className="cl-fact">
              <h2>How to make</h2>
              <ol className="cl-steps">
                {steps.map((t, i) => <li key={i}><span>{i + 1}</span>{t}</li>)}
              </ol>
            </div>
            <div className="cl-fact">
              <h2>Pack sizes</h2>
              <table className="cl-table">
                <thead><tr><th>Pack</th><th>Makes</th><th>MRP</th></tr></thead>
                <tbody>
                  {p.sizes.map((z) => (
                    <tr key={z.g}><td>{sizeLabel(z)}</td><td>{z.bulk ? 'About 50 to 83 cups' : `1 cup, ${z.ml} ml`}</td><td>{tk(z.price)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cl-fact">
              <h2>Directions in Bangla</h2>
              <p lang="bn" className="cl-bn-text">{p.bnHow}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cl-sec alt">
        <div className="cl-wrap">
          <h2 className="cl-h2">You may also like</h2>
          <div className="cl-grid four">
            {more.map((x) => <ProductCard key={x.id} p={x} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
