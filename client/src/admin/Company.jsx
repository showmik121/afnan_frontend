import { useCallback, useEffect, useRef, useState } from 'react';
import { adminFetch } from './api.js';
import { ACCEPT, ACCEPT_DOCUMENT, uploadSiteFile } from './upload.js';

const LOGOS = [['/img/bd-govt.png', 'Government'], ['/img/bsti.png', 'BSTI']];

// One form field with its label.
function Field({ id, label, value, onChange, area, ...props }) {
  const Tag = area ? 'textarea' : 'input';
  return <div className="fld"><label htmlFor={id}>{label}</label><Tag id={id} value={value || ''} onChange={(e) => onChange(e.target.value)} {...(area && { rows: 3 })} {...props} /></div>;
}

// A file picker that uploads and reports the new address.
function Upload({ id, label, accept, folder, pdf, onDone, onError }) {
  const [busy, setBusy] = useState(false);
  // The form may be edited while the upload runs, so finish with the newest handler, not the old one.
  const done = useRef(onDone);
  done.current = onDone;
  const pick = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    onError('');
    setBusy(true);
    try {
      const url = await uploadSiteFile(file, folder, { pdf });
      done.current(url);
    } catch (err) {
      onError(err.message);
    }
    setBusy(false);
  };
  return <div className="fld"><label htmlFor={id}>{busy ? 'Uploading…' : label}</label><input id={id} type="file" accept={accept} disabled={busy} onChange={pick} /></div>;
}

// A list of small groups of fields (facts, journey entries) stored as arrays.
function Rows({ name, columns, rows, onChange, max }) {
  const set = (i, c, v) => onChange(rows.map((row, at) => (at === i ? row.map((old, col) => (col === c ? v : old)) : row)));
  return (
    <>
      {rows.map((row, i) => (
        <fieldset key={i} className="adm-size">
          <legend>{name} {i + 1}</legend>
          {columns.map(([label, max_, area], c) => <Field key={label} id={`${name}-${i}-${c}`} label={label} value={row[c]} maxLength={max_} area={area} required onChange={(v) => set(i, c, v)} />)}
          <button type="button" className="btn btn-outline" onClick={() => onChange(rows.filter((_, at) => at !== i))}>Remove {name.toLowerCase()} {i + 1}</button>
        </fieldset>
      ))}
      {rows.length < max && <button type="button" className="btn btn-outline" onClick={() => onChange([...rows, columns.map(() => '')])}>Add {name.toLowerCase()}</button>}
    </>
  );
}

// One section with its own Save button.
function Section({ title, initial, save, children }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState('');
  const [state, setState] = useState('idle'); // idle | saving | saved
  const change = (next) => { setValue(next); setState('idle'); };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setState('saving');
    try {
      change(await save(value));
      setState('saved');
    } catch (err) {
      setError(err.message);
      setState('idle');
    }
  };

  return (
    <form className="panel adm-section" onSubmit={submit} aria-label={title}>
      <h2>{title}</h2>
      {children(value, change, setError)}
      <p className="f-status failed" role="alert">{error}</p>
      <button type="submit" className="btn btn-primary" disabled={state === 'saving'}>{state === 'saving' ? 'Saving…' : `Save ${title.toLowerCase()}`}</button>
      <p className="f-status sent" role="status">{state === 'saved' && 'Saved. The website shows it within about a minute.'}</p>
    </form>
  );
}

export default function Company({ token, onExpired }) {
  const [data, setData] = useState({ status: 'loading' });

  const call = useCallback(async (path, options) => {
    try {
      return await adminFetch(token, path, options);
    } catch (err) {
      if (err.status === 401) onExpired();
      throw err;
    }
  }, [token, onExpired]);

  // Loaded once: a token refresh must not wipe what is being typed.
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    call('/settings').then(({ settings }) => setData({ status: 'ready', settings }), () => setData({ status: 'failed' }));
  }, [attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  if (data.status === 'loading') return <p role="status">Loading…</p>;
  if (data.status === 'failed') return <p className="f-status failed" role="alert">Could not load the details. <button type="button" className="btn btn-outline" onClick={() => { setData({ status: 'loading' }); setAttempt(attempt + 1); }}>Try again</button></p>;

  const { company, about, founder, journey, certs } = data.settings;
  if (!company || !about || !founder || !journey || !certs) return <p className="panel">The details are not in the database yet. Run the seed migration (0009).</p>;

  const save = (key) => async (value) => (await call(`/settings/${key}`, { method: 'PUT', body: { value } })).value;

  return (
    <>
      <Section title="Contact details" initial={company} save={save('company')}>
        {(v, change) => (
          <>
            <p className="adm-muted">An empty field is hidden on the website.</p>
            {[['phone', 'Phone', 20], ['whatsapp', 'WhatsApp', 20], ['email', 'Email', 200], ['hours', 'Office hours', 100], ['address', 'Address', 200]].map(([key, label, max]) => (
              <Field key={key} id={`co-${key}`} label={label} value={v[key]} maxLength={max} onChange={(next) => change({ ...v, [key]: next })} />
            ))}
          </>
        )}
      </Section>

      <Section title="About facts" initial={about} save={save('about')}>
        {(v, change) => <Rows name="Fact" max={10} columns={[['Name', 40], ['Value', 120]]} rows={v.facts} onChange={(facts) => change({ facts })} />}
      </Section>

      <Section title="Journey" initial={journey} save={save('journey')}>
        {(v, change) => <Rows name="Entry" max={12} columns={[['Year', 10], ['Title', 60], ['Description', 300, true]]} rows={v} onChange={change} />}
      </Section>

      <Section title="Founder" initial={founder} save={save('founder')}>
        {(v, change, setError) => (
          <>
            {[['name', 'Founder name', 80], ['role', 'Role', 80], ['initials', 'Initials', 4]].map(([key, label, max]) => (
              <Field key={key} id={`fo-${key}`} label={label} value={v[key]} maxLength={max} required={key === 'name'} onChange={(next) => change({ ...v, [key]: next })} />
            ))}
            <Field id="fo-quote" label="Quote" area value={v.quote} maxLength={600} onChange={(quote) => change({ ...v, quote })} />
            {v.photo && <img className="adm-thumb" src={v.photo} alt="Current founder" />}
            <Upload id="fo-photo" label="Founder photo (JPG, PNG or WebP, up to 5 MB)" accept={ACCEPT} folder="founder" onError={setError} onDone={(photo) => change({ ...v, photo })} />
          </>
        )}
      </Section>

      <Section title="Certificates" initial={certs} save={save('certs')}>
        {(groups, change, setError) => groups.map((g, gi) => {
          const setItems = (items) => change(groups.map((old, at) => (at === gi ? { ...old, items } : old)));
          const setItem = (i, patch) => setItems(g.items.map((old, at) => (at === i ? { ...old, ...patch } : old)));
          return (
            <div key={gi}>
              <h3>{g.group}</h3>
              <p className="adm-muted">Uploaded files are public. Cover private details before uploading.</p>
              {g.items.map((c, i) => (
                <fieldset key={c.id} className="adm-size">
                  <legend>{c.title || 'New certificate'}</legend>
                  <Field id={`${c.id}-title`} label="Certificate title" value={c.title} maxLength={80} required onChange={(title) => setItem(i, { title })} />
                  <Field id={`${c.id}-issuer`} label="Issued by" value={c.issuer} maxLength={120} onChange={(issuer) => setItem(i, { issuer })} />
                  <div className="fld"><label htmlFor={`${c.id}-logo`}>Logo</label>
                    <select id={`${c.id}-logo`} value={c.logo} onChange={(e) => setItem(i, { logo: e.target.value })}>{LOGOS.map(([value, name]) => <option key={value} value={value}>{name}</option>)}</select>
                  </div>
                  {c.file && <p className="adm-muted"><a href={c.file} target="_blank" rel="noreferrer">View current file</a> · <button type="button" className="adm-name" onClick={() => setItem(i, { file: '' })}>Remove file</button></p>}
                  <Upload id={`${c.id}-file`} label="Certificate file (JPG, PNG, WebP or PDF, up to 5 MB)" accept={ACCEPT_DOCUMENT} folder={`certs/${c.id}`} pdf onError={setError} onDone={(file) => setItem(i, { file })} />
                  <button type="button" className="btn btn-outline" onClick={() => setItems(g.items.filter((_, at) => at !== i))}>Remove certificate</button>
                </fieldset>
              ))}
              {g.items.length < 10 && <button type="button" className="btn btn-outline" onClick={() => setItems([...g.items, { id: `cert-${Date.now().toString(36)}`, title: '', issuer: '', logo: LOGOS[0][0], file: '' }])}>Add to {g.group}</button>}
            </div>
          );
        })}
      </Section>
    </>
  );
}
