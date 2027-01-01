import { useCallback, useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './supabaseClient.js';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';
import './admin.css';

export default function AdminApp() {
  const [session, setSession] = useState(undefined); // undefined = still checking
  const [notice, setNotice] = useState('');

  // Keep the admin area out of search results.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    const title = document.title;
    document.title = 'Admin — Affan Food';
    return () => { meta.remove(); document.title = title; };
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  // Stable, so the inbox does not reload on every render.
  const expire = useCallback(() => { setNotice('Your session ended. Please sign in again.'); supabase.auth.signOut(); }, []);
  const signOut = () => { setNotice(''); supabase.auth.signOut(); };

  if (session === undefined) return <main className="adm"><p role="status">Loading…</p></main>;

  return (
    <main className="adm">
      <Routes>
        <Route path="login" element={session ? <Navigate to="/admin" replace /> : <Login notice={notice} />} />
        <Route index element={session ? <Dashboard token={session.access_token} onExpired={expire} onSignOut={signOut} /> : <Navigate to="/admin/login" replace />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </main>
  );
}
