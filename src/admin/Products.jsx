import { useCallback, useEffect, useState } from 'react';
import { adminFetch } from './api.js';
import ProductForm from './ProductForm.jsx';
import { imgFor, tk } from '../data/products.js';

export default function Products({ token, onExpired }) {
  const [list, setList] = useState({ status: 'loading' });
  const [editing, setEditing] = useState(null); // null closed, {} new, { product }
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const call = useCallback(async (path, options) => {
    try {
      return await adminFetch(token, path, options);
    } catch (err) {
      if (err.status === 401) onExpired();
      throw err;
    }
  }, [token, onExpired]);

  const load = useCallback(async () => {
    try {
      const { products } = await call('/products');
      setList({ status: 'ready', products });
    } catch {
      setList({ status: 'failed' });
    }
  }, [call]);

  useEffect(() => { load(); }, [load]);

  const change = async (path, options, done) => {
    setBusy(true);
    setNotice('');
    try {
      await call(path, options);
      setNotice(done);
      await load();
    } catch (err) {
      setNotice(err.message);
    }
    setBusy(false);
  };

  const move = (i, by) => {
    const ids = list.products.map((p) => p.id);
    [ids[i], ids[i + by]] = [ids[i + by], ids[i]];
    change('/product-order', { method: 'PUT', body: { ids } }, 'Order saved.');
  };

  const save = async (body) => {
    if (editing.product) await call(`/products/${body.id}`, { method: 'PUT', body });
    else await call('/products', { method: 'POST', body });
    setEditing(null);
    setNotice('Saved. The website shows it within about a minute.');
    load();
  };

  return (
    <>
      <div className="adm-row">
        <p className="adm-muted" role="status">{notice}</p>
        <button type="button" className="btn btn-primary" onClick={() => setEditing({})}>Add product</button>
      </div>
      <section className="panel" aria-label="Products">
        {list.status === 'loading' && <p role="status">Loading…</p>}
        {list.status === 'failed' && <p className="f-status failed" role="alert">Could not load the products. <button type="button" className="btn btn-outline" onClick={load}>Try again</button></p>}
        {list.status === 'ready' && !list.products.length && <p>No products in the database yet. Run the seed migration (0007).</p>}
        {list.status === 'ready' && (
          <ul className="adm-products">
            {list.products.map((p, i) => (
              <li key={p.id}>
                <img className="adm-thumb" src={imgFor(p)} alt="" />
                <div className="adm-info">
                  <b>{p.name}</b> {p.hidden && <span className="adm-chip adm-spam">Hidden</span>}
                  <span className="adm-muted">{p.sizes.map((s) => `${s.g} g ${tk(s.price)}`).join(' · ')}</span>
                </div>
                <div className="adm-row adm-start">
                  <button type="button" className="btn btn-outline" aria-label={`Edit ${p.name}`} onClick={() => setEditing({ product: p })}>Edit</button>
                  <button type="button" className="btn btn-outline" aria-label={`${p.hidden ? 'Show' : 'Hide'} ${p.name}`} disabled={busy} onClick={() => change(`/products/${p.id}`, { method: 'PATCH', body: { hidden: !p.hidden } }, p.hidden ? 'Product is visible again.' : 'Product hidden.')}>{p.hidden ? 'Show' : 'Hide'}</button>
                  <button type="button" className="btn btn-outline" aria-label={`Move ${p.name} up`} disabled={busy || i === 0} onClick={() => move(i, -1)}>↑</button>
                  <button type="button" className="btn btn-outline" aria-label={`Move ${p.name} down`} disabled={busy || i === list.products.length - 1} onClick={() => move(i, 1)}>↓</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      {editing && <ProductForm product={editing.product} onSave={save} onClose={() => setEditing(null)} />}
    </>
  );
}
