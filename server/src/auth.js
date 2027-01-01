import { fail } from './http.js';

const unauthorized = () => fail(401, 'unauthorized', 'Please sign in');

// Returns { user, db } for an admin, or { error } holding the response to send.
export async function requireAdmin(authorization, { getAuthClient, getUserClient }) {
  const token = /^Bearer (\S+)$/i.exec(authorization || '')?.[1];
  if (!token) return { error: unauthorized() };

  const { data, error } = await getAuthClient().auth.getUser(token);
  // An outage must not look like a bad token, or the client would sign the admin out.
  if (error && !(error.status >= 400 && error.status < 500)) {
    console.error(`Token check failed: ${error.status || 'no status'}`);
    return { error: fail(503, 'auth_unavailable', 'Sign-in could not be checked. Try again.') };
  }
  if (error || !data?.user) return { error: unauthorized() };

  const db = getUserClient(token);
  const { data: row, error: dbError } = await db.from('admin_users').select('role').eq('user_id', data.user.id).maybeSingle();
  if (dbError) {
    console.error(`Admin lookup failed: ${dbError.code || 'no code'}`);
    return { error: fail(502, 'lookup_failed', 'Could not check your access') };
  }
  if (!row) return { error: fail(403, 'forbidden', 'This account is not an admin') };

  return { user: { id: data.user.id, email: data.user.email, role: row.role }, db };
}
