import { useCallback, useEffect, useState } from 'react';

// The protected admin layout. Inbox and product screens go inside it later.
export default function Dashboard({ token, onExpired, onSignOut }) {
  const [state, setState] = useState({ status: 'loading' });

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const res = await fetch('/api/admin/me', { headers: { Authorization: `Bearer ${token}` } });
      if (res.status === 401) return onExpired();
      if (res.status === 403) return setState({ status: 'forbidden' });
      if (!res.ok) throw new Error(res.status);
      const { user } = await res.json();
      setState({ status: 'ready', user });
    } catch {
      setState({ status: 'failed' });
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="panel">
      <h2>Admin</h2>
      {state.status === 'loading' && <p role="status">Checking your access…</p>}
      {state.status === 'ready' && <p>Signed in as <b>{state.user.email}</b></p>}
      {state.status === 'forbidden' && <p className="f-status failed" role="alert">This account is not an admin.</p>}
      {state.status === 'failed' && <p className="f-status failed" role="alert">Could not reach the server. <button type="button" className="btn btn-outline" onClick={load}>Try again</button></p>}
      <button type="button" className="btn btn-outline adm-out" onClick={onSignOut}>Sign out</button>
    </div>
  );
}
