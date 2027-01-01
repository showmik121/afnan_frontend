import { useEffect, useRef, useState } from 'react';
import { ACCEPT, uploadImage } from './upload.js';

const ID_RE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const DECOR = { tea: 'milk', coffee: 'coffee', drink: 'orange' }; // floating pieces on the home page
const BLANK = { id: '', brand: '', name: '', cat: 'tea', bg: '#fbf3ee', deep: '#2b1d14', accent: '#c8283a', chips: [], sizes: [{ g: '', ml: '', price: '' }] };
const number = (v) => (v === '' || v == null ? null : Number(v));

// Add or edit one product. `onSave` throws with the server's message when it refuses.
export default function ProductForm({ product, onSave, onClose }) {
  const creating = !product;
  const [f, setF] = useState(() => {
    const start = product || BLANK;
    return { ...start, chipText: (start.chips || []).join(', '), sizes: start.sizes.map((s) => ({ ...s })) };
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const closeButton = useRef(null);

  useEffect(() => {
    const before = document.activeElement;
    closeButton.current.focus();
    return () => before?.focus?.();
  }, []);

  const set = (key, value) => setF((now) => ({ ...now, [key]: value }));
  const setSize = (i, key, value) => setF((now) => ({ ...now, sizes: now.sizes.map((s, at) => (at === i ? { ...s, [key]: value } : s)) }));

  const upload = async (event, apply) => {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    if (!ID_RE.test(f.id)) { setError('Fill in the id first (small letters, numbers and hyphens).'); return; }
    setError('');
    setBusy(true);
    try {
      apply(await uploadImage(file, f.id));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!f.image) { setError('Upload a product photo.'); return; }
    setBusy(true);
    const { chipText, hidden, ...rest } = f;
    const body = {
      ...rest,
      img: rest.img || rest.id,
      decor: rest.decor || DECOR[rest.cat],
      chips: chipText.split(',').map((c) => c.trim()).filter(Boolean),
      sizes: f.sizes.map((s) => ({ ...s, g: number(s.g), ml: number(s.ml), price: number(s.price) })),
    };
    try {
      await onSave(body);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const input = (key, label, props = {}) => (
    <div className="fld"><label htmlFor={`pf-${key}`}>{label}</label><input id={`pf-${key}`} value={f[key] || ''} onChange={(e) => set(key, e.target.value)} {...props} /></div>
  );
  const area = (key, label, max) => (
    <div className="fld"><label htmlFor={`pf-${key}`}>{label}</label><textarea id={`pf-${key}`} rows={3} maxLength={max} value={f[key] || ''} onChange={(e) => set(key, e.target.value)} /></div>
  );

  return (
    <div className="adm-shade" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="adm-drawer" role="dialog" aria-modal="true" aria-labelledby="pf-title">
        <div className="adm-row">
          <h2 id="pf-title">{creating ? 'Add product' : f.name}</h2>
          <button type="button" className="btn btn-outline" ref={closeButton} onClick={onClose}>Close</button>
        </div>
        <form onSubmit={submit}>
          {input('id', 'Id (used in the page address)', { required: true, maxLength: 40, disabled: !creating, placeholder: 'e.g. kara' })}
          {input('name', 'Product name', { required: true, maxLength: 80 })}
          {input('brand', 'Brand', { required: true, maxLength: 40 })}
          {input('bn', 'Bangla name', { maxLength: 120, lang: 'bn' })}
          <div className="fld"><label htmlFor="pf-cat">Category</label>
            <select id="pf-cat" value={f.cat} onChange={(e) => set('cat', e.target.value)}><option value="tea">Tea</option><option value="coffee">Coffee</option><option value="drink">Flavoured drink</option></select>
          </div>
          {input('type', 'Type', { maxLength: 120 })}
          {input('collection', 'Collection', { maxLength: 80 })}
          {input('heroWord', 'Big word on the home page', { maxLength: 30 })}
          {area('desc', 'Short description', 400)}
          {area('about', 'About', 1500)}
          {input('chipText', 'Highlights (separate with commas, up to 6)')}
          {area('ing', 'Ingredients', 1500)}
          {area('bnIng', 'Ingredients in Bangla', 1500)}
          {area('bnHow', 'How to make, in Bangla', 1500)}
          <div className="adm-colours">
            {[['bg', 'Background'], ['deep', 'Dark'], ['accent', 'Accent']].map(([key, label]) => <div key={key}>{input(key, `${label} colour`, { type: 'color' })}</div>)}
          </div>

          <div className="fld"><label htmlFor="pf-photo">Product photo (JPG, PNG or WebP, up to 2 MB)</label>
            {f.image && <img className="adm-thumb" src={f.image} alt="Current product photo" />}
            <input id="pf-photo" type="file" accept={ACCEPT} onChange={(e) => upload(e, (url) => setF((now) => ({ ...now, image: url, packImage: url })))} />
          </div>
          {f.scene && (
            <label className="adm-check"><input type="checkbox" checked onChange={() => set('scene', '')} /> Show the large scene picture on the product page (untick to show the photo instead)</label>
          )}

          <h3>Sizes and prices</h3>
          {f.sizes.map((s, i) => (
            <fieldset key={i} className="adm-size">
              <legend>Size {i + 1}</legend>
              <div className="adm-colours">
                {[['g', 'Grams'], ['ml', 'Water (ml)'], ['price', 'Price (৳)']].map(([key, label]) => (
                  <div className="fld" key={key}><label htmlFor={`pf-${key}-${i}`}>{label}</label>
                    <input id={`pf-${key}-${i}`} type="number" min="1" step="1" inputMode="numeric" required={key !== 'ml' || !s.bulk} value={s[key] ?? ''} onChange={(e) => setSize(i, key, e.target.value)} />
                  </div>
                ))}
              </div>
              <label className="adm-check"><input type="checkbox" checked={!!s.bulk} onChange={(e) => setSize(i, 'bulk', e.target.checked)} /> Bulk pack (for shops)</label>
              <label className="adm-check"><input type="checkbox" checked={!!s.hot} onChange={(e) => setSize(i, 'hot', e.target.checked)} /> Needs hot water</label>
              <div className="fld"><label htmlFor={`pf-pic-${i}`}>Picture of this size (optional)</label>
                {s.image && <img className="adm-thumb" src={s.image} alt={`Size ${i + 1}`} />}
                <input id={`pf-pic-${i}`} type="file" accept={ACCEPT} onChange={(e) => upload(e, (url) => setSize(i, 'image', url))} />
              </div>
              {f.sizes.length > 1 && <button type="button" className="btn btn-outline" onClick={() => set('sizes', f.sizes.filter((_, at) => at !== i))}>Remove size {i + 1}</button>}
            </fieldset>
          ))}
          {f.sizes.length < 8 && <button type="button" className="btn btn-outline" onClick={() => set('sizes', [...f.sizes, { g: '', ml: '', price: '' }])}>Add size</button>}

          <p className="f-status failed" role="alert">{error}</p>
          <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Please wait…' : 'Save product'}</button>
        </form>
      </div>
    </div>
  );
}
