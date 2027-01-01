// Calls to /api/admin with the signed-in user's token. Throws an Error that carries the HTTP status.
import { apiUrl } from '../data/apiUrl.js';
export async function adminFetch(token, path, { method = 'GET', body } = {}) {
  const res = await fetch(apiUrl(`/api/admin${path}`), {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body && { 'Content-Type': 'application/json' }) },
    ...(body && { body: JSON.stringify(body) }),
  });
  if (!res.ok) {
    const message = await res.json().then((data) => data?.error?.message, () => null);
    throw Object.assign(new Error(message || 'Could not reach the server. Try again.'), { status: res.status });
  }
  return res.json();
}
