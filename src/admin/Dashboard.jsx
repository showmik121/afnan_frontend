import { useCallback, useEffect, useState } from 'react';
import { adminFetch } from './api.js';
import Inbox from './Inbox.jsx';
import Products from './Products.jsx';
import Company from './Company.jsx';

// The protected admin layout.
export default function Dashboard({ token, onExpired, onSignOut }) {
  const [state, setState] = useState({ status: 'loading' });
  const [view, setView] = useState('Inbox');

  const load = useCallback(async () => {
    try {
      const { user } = await adminFetch(token, '/me');
      setState({ status: 'ready', user });
    } catch (err) {
      if (err.status === 401) onExpired();
      else setState({ status: err.status === 403 ? 'forbidden' : 'failed' });
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const signOut = <button type="button" className="btn btn-outline" onClick={onSignOut}>Sign out</button>;

  if (state.status !== 'ready') {
    return (
      <div className="panel">
        <h2>Admin</h2>
        {state.status === 'loading' && <p role="status">Checking your access…</p>}
        {state.status === 'forbidden' && <p className="f-status failed" role="alert">This account is not an admin.</p>}
        {state.status === 'failed' && <p className="f-status failed" role="alert">Could not reach the server. <button type="button" className="btn btn-outline" onClick={load}>Try again</button></p>}
        <p>{signOut}</p>
      </div>
    );
  }

  return (
    <div className="adm-dash">
      <div className="adm-row">
        <div><h1>{view}</h1><p className="adm-muted">Signed in as <b>{state.user.email}</b></p></div>
        {signOut}
      </div>
      <nav className="adm-nav" aria-label="Admin sections">
        {['Inbox', 'Products', 'Company'].map((name) => <button type="button" key={name} className="btn btn-outline" aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
      </nav>
      {view === 'Inbox' && <Inbox token={token} onExpired={onExpired} />}
      {view === 'Products' && <Products token={token} onExpired={onExpired} />}
      {view === 'Company' && <Company token={token} onExpired={onExpired} />}
    </div>
  );
}
