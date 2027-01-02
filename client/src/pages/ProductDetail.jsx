import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { AddButton, BuyNow, SkuCard } from '../components/Shop.jsx';
import { PRODUCTS, CARTON, CATEGORY_LABEL, byId, skuOf, imgFor, isCarton, sizeLabel, tk, unitLabel, unitPrice } from '../data/products.js';

const packLabel = (z) => (z.bulk ? '1 kg' : `${z.g} g`);

export default function ProductDetail() {
  const { id } = useParams();
  const p = byId(id);
  const [sp, setSp] = useSearchParams();
  if (!p) return <Navigate to="/products" replace />;
  const si = Math.max(0, p.sizes.findIndex((z) => String(z.g) === sp.get('size')));
  const setSi = (i) => setSp({ size: p.sizes[i].g }, { replace: true, preventScrollReset: true });
  const s = p.sizes[si];
  const sku = skuOf(`${p.id}-${s.g}`);
  const steps = s.bulk
    ? ['Take one level serving, about 12 to 20 g.', 'Add hot water to a cup and mix in the serving.', 'Stir well and enjoy.']
    : ['Pour the sachet into a cup.', `Add ${s.ml} ml ${s.hot ? 'hot ' : ''}water.`, 'Stir well and enjoy.'];
  const more = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);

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
                      <b>{packLabel(z)}</b><span>{tk(unitPrice(z))}</span><small>{isCarton(z) ? `${CARTON} × ${tk(z.price)}` : 'one bag'}</small>
                    </button>
                  ))}
                </div>
              )}
              {isCarton(s) ? (
                <div className="cl-sum" aria-label="How the carton price is worked out">
                  <p className="cl-sum-h">What one carton costs</p>
                  <div className="cl-sum-row">
                    <span><b>{CARTON}</b>sachets in the box</span>
                    <i aria-hidden="true">×</i>
                    <span><b>{tk(s.price)}</b>printed on each</span>
                    <i aria-hidden="true">=</i>
                    <strong><b>{tk(unitPrice(s))}</b>one carton</strong>
                  </div>
                  <p className="cl-sum-note">
                    Sold by the carton, not one sachet at a time. Each {s.g} g sachet makes a {s.ml} ml cup, so a carton is {CARTON} cups.
                    {' '}<Link to="/wholesale">Shops pay a lower dealer price</Link>.
                  </p>
                </div>
              ) : (
                <div className="cl-price">
                  <strong>{tk(s.price)}</strong>
                  <span>One 1 kg bag, bought on its own. Makes about 50 to 83 cups.</span>
                </div>
              )}
              <div className="cl-pd-cta">
                <AddButton sku={sku} /><BuyNow sku={sku} />
              </div>
              <p className="cl-note">Sample prices. The MRP of a single sachet is printed on the pack. <Link to="/wholesale">Buying for a shop?</Link></p>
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
                <thead><tr><th>Pack</th><th>In a carton</th><th>Each</th><th>Carton price</th></tr></thead>
                <tbody>
                  {p.sizes.map((z) => (
                    <tr key={z.g}>
                      <td>{sizeLabel(z)}</td>
                      <td>{isCarton(z) ? `${CARTON} sachets` : 'sold singly'}</td>
                      <td>{isCarton(z) ? tk(z.price) : '—'}</td>
                      <td><b>{tk(unitPrice(z))}</b></td>
                    </tr>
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
          <div className="sh-grid">{more.map((x) => <SkuCard key={x.id} sku={skuOf(`${x.id}-${x.sizes[0].g}`)} />)}</div>
        </div>
      </section>
    </div>
  );
}
