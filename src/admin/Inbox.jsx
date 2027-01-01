import { useCallback, useEffect, useRef, useState } from 'react';
import { adminFetch } from './api.js';
import Drawer from './Drawer.jsx';
import { STATUSES, label, when } from './format.js';

const KINDS = {
  contact: { title: 'Contact messages', column: ['topic', 'Query for'] },
  dealer: { title: 'Dealer enquiries', column: ['area', 'District & area'] },
};
const NO_FILTERS = { status: '', from: '', to: '', q: '' };

const toQuery = (values) => {
  const params = new URLSearchParams(Object.entries(values).filter(([, v]) => v));
  return params.size ? `?${params}` : '';
};

export default function Inbox({ token, onExpired }) {
  const [kind, setKind] = useState('contact');
  const [filters, setFilters] = useState(NO_FILTERS);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [list, setList] = useState({ status: 'loading' });
  const [counts, setCounts] = useState({});
  const [open, setOpen] = useState(null);
  const [notice, setNotice] = useState('');
  const latest = useRef(0);

  const call = useCallback(async (path, options) => {
    try {
      return await adminFetch(token, path, options);
    } catch (err) {
      if (err.status === 401) onExpired();
      throw err;
    }
  }, [token, onExpired]);

  const load = useCallback(async () => {
    const id = ++latest.current; // a slower, older request must not overwrite this one
    setList({ status: 'loading' });
    call('/counts').then(setCounts).catch(() => setCounts({}));
    try {
      const data = await call(`/${kind}${toQuery({ ...filters, page: page > 1 ? page : '' })}`);
      if (id !== latest.current) return;
      // The last row of a later page was moved away.
      if (!data.items.length && page > 1) setPage(page - 1);
      else setList({ status: 'ready', ...data });
    } catch {
      if (id === latest.current) setList({ status: 'failed' });
    }
  }, [call, kind, filters, page]);

  useEffect(() => { load(); }, [load]);

  const change = (next) => { setFilters({ ...filters, ...next }); setPage(1); setNotice(''); };
  const switchTo = (next) => { setKind(next); setFilters(NO_FILTERS); setSearch(''); setPage(1); setNotice(''); };

  const save = async (patch) => {
    await call(`/${kind}/${open.id}`, { method: 'PATCH', body: patch });
    setOpen(null);
    setNotice('Saved.');
    load();
  };

  const exportCsv = async () => {
    setNotice('Preparing the file…');
    try {
      const { csv, filename, truncated } = await call(`/${kind}/export.csv${toQuery(filters)}`);
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      link.download = filename;
      link.click();
      URL.revokeObjectURL(link.href);
      setNotice(truncated ? 'Only the newest 5000 rows were exported. Narrow the dates for the rest.' : 'File downloaded.');
    } catch {
      setNotice('Could not export. Try again.');
    }
  };

  const [key, heading] = KINDS[kind].column;
  const pages = list.status === 'ready' ? Math.max(1, Math.ceil(list.total / list.pageSize)) : 1;
  const filtered = Object.values(filters).some(Boolean);

  return (
    <>
      <div className="adm-tabs">
        {Object.entries(KINDS).map(([id, { title }]) => (
          <button type="button" key={id} className="adm-tab" aria-pressed={kind === id} onClick={() => switchTo(id)}>
            <span>{title}</span>
            <b>{counts[id] ?? '–'}</b>
            <small>new</small>
          </button>
        ))}
      </div>

      <form className="adm-filters" role="search" onSubmit={(e) => { e.preventDefault(); change({ q: search.trim() }); }}>
        <div className="fld"><label htmlFor="adm-q">Name or phone</label><input id="adm-q" type="search" maxLength={100} value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <div className="fld"><label htmlFor="adm-filter">Show</label>
          <select id="adm-filter" value={filters.status} onChange={(e) => change({ status: e.target.value })}>
            <option value="">All except spam</option>
            {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
            <option value="all">Everything</option>
          </select>
        </div>
        <div className="fld"><label htmlFor="adm-from">From</label><input id="adm-from" type="date" value={filters.from} onChange={(e) => change({ from: e.target.value })} /></div>
        <div className="fld"><label htmlFor="adm-to">To</label><input id="adm-to" type="date" value={filters.to} onChange={(e) => change({ to: e.target.value })} /></div>
        <div className="adm-row adm-start adm-actions">
          <button type="submit" className="btn btn-primary">Search</button>
          <button type="button" className="btn btn-outline" onClick={load}>Refresh</button>
          <button type="button" className="btn btn-outline" onClick={exportCsv}>Export CSV</button>
        </div>
      </form>
      <p className="adm-muted" role="status">{notice}</p>

      <section className="panel" aria-label={KINDS[kind].title}>
        {list.status === 'loading' && <p role="status">Loading…</p>}
        {list.status === 'failed' && <p className="f-status failed" role="alert">Could not load the list. <button type="button" className="btn btn-outline" onClick={load}>Try again</button></p>}
        {list.status === 'ready' && !list.items.length && <p>{filtered ? 'Nothing matches these filters.' : 'No messages yet.'}</p>}
        {list.status === 'ready' && list.items.length > 0 && (
          <>
            <table className="adm-table">
              <thead><tr><th>Name</th><th>Phone</th><th>{heading}</th><th>Received</th><th>Status</th></tr></thead>
              <tbody>
                {list.items.map((item) => (
                  <tr key={item.id}>
                    <td data-label="Name"><button type="button" className="adm-name" onClick={() => setOpen(item)}>{item.name}</button></td>
                    <td data-label="Phone">{item.phone}</td>
                    <td data-label={heading}>{item[key] || '—'}</td>
                    <td data-label="Received">{when(item.created_at)}</td>
                    <td data-label="Status"><span className={`adm-chip adm-${item.status}`}>{label(item.status)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="adm-row">
              <button type="button" className="btn btn-outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
              <span className="adm-muted">Page {page} of {pages} · {list.total} total</span>
              <button type="button" className="btn btn-outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          </>
        )}
      </section>

      {open && <Drawer kind={kind} item={open} onSave={save} onClose={() => setOpen(null)} />}
    </>
  );
}
