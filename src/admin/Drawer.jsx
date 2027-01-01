import { useEffect, useRef, useState } from 'react';
import { STATUSES, label, when } from './format.js';

const DETAILS = {
  contact: [['email', 'Email'], ['topic', 'Query for'], ['subject', 'Subject'], ['msg', 'Message']],
  dealer: [['shop', 'Shop'], ['area', 'District & area'], ['biz', 'Business type'], ['qty', 'Monthly quantity'], ['msg', 'Message']],
};

// Details of one enquiry. `onSave` throws when the server refuses.
export default function Drawer({ kind, item, onSave, onClose }) {
  const [status, setStatus] = useState(item.status);
  const [note, setNote] = useState(item.admin_note || '');
  const [state, setState] = useState('idle'); // idle | saving | failed
  const closeButton = useRef(null);

  useEffect(() => {
    const before = document.activeElement;
    closeButton.current.focus();
    return () => before?.focus?.();
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setState('saving');
    try {
      await onSave({ status, admin_note: note });
    } catch {
      setState('failed');
    }
  };

  return (
    <div className="adm-shade" onMouseDown={(e) => e.target === e.currentTarget && onClose()} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="adm-drawer" role="dialog" aria-modal="true" aria-labelledby="adm-drawer-title">
        <div className="adm-row">
          <h2 id="adm-drawer-title">{item.name}</h2>
          <button type="button" className="btn btn-outline" ref={closeButton} onClick={onClose}>Close</button>
        </div>
        <p className="adm-muted">{when(item.created_at)}</p>
        <div className="adm-row adm-start">
          <a className="btn btn-outline" href={`tel:${item.phone}`}>Call {item.phone}</a>
          <a className="btn btn-outline" href={`https://wa.me/88${item.phone}`} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <dl>
          {DETAILS[kind].filter(([key]) => item[key]).map(([key, name]) => <div key={key}><dt>{name}</dt><dd>{item[key]}</dd></div>)}
        </dl>
        <form onSubmit={save}>
          <div className="fld"><label htmlFor="adm-status">Status</label>
            <select id="adm-status" value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
          </div>
          <div className="fld"><label htmlFor="adm-note">Your note</label>
            <textarea id="adm-note" rows={4} maxLength={2000} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={state === 'saving'}>{state === 'saving' ? 'Saving…' : 'Save'}</button>
          <p className="f-status failed" role="alert">{state === 'failed' && 'Could not save. Check your connection and try again.'}</p>
        </form>
      </div>
    </div>
  );
}
