import { useState } from 'react';
import { supabase } from './supabaseClient.js';

export default function Login({ notice }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    const { error: failed } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    // On success the session listener moves us on and this form unmounts.
    if (failed) {
      setError(failed.status === 400 ? 'Wrong email or password.' : 'Could not sign in. Check your connection and try again.');
      setBusy(false);
    }
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h2>Admin sign in</h2>
      {notice && <p className="adm-note" role="status">{notice}</p>}
      <div className="fld"><label htmlFor="adm-email">Email</label><input id="adm-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div className="fld"><label htmlFor="adm-password">Password</label><input id="adm-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      <p className="f-status failed" role="alert">{error}</p>
    </form>
  );
}
