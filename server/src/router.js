// Every API request goes through here, from both Express and the Netlify function.
import { saveEnquiry } from './enquiries.js';
import { requireAdmin } from './auth.js';
import { fail } from './http.js';

export const MAX_BODY_BYTES = 20 * 1024;

export const tooLarge = () => fail(413, 'payload_too_large', 'The request is too large');

async function handleAdmin(method, path, authorization, adminDeps) {
  // Access is checked first, so strangers cannot probe which admin paths exist.
  const access = await requireAdmin(authorization, adminDeps);
  if (access.error) return access.error;

  if (path !== '/api/admin/me') return fail(404, 'not_found', 'Not found');
  if (method !== 'GET') return fail(405, 'method_not_allowed', 'Use GET');
  const { email, role } = access.user;
  return { status: 200, body: { user: { email, role } } };
}

export async function handleRequest({ method, path, text, authorization }, getDb, adminDeps) {
  try {
    if (path.startsWith('/api/admin/')) return await handleAdmin(method, path, authorization, adminDeps);

    const type = /^\/api\/(contact|dealer)\/?$/.exec(path)?.[1];
    if (!type) return fail(404, 'not_found', 'Not found');
    if (method !== 'POST') return fail(405, 'method_not_allowed', 'Use POST');
    if (Buffer.byteLength(text) > MAX_BODY_BYTES) return tooLarge();

    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return fail(400, 'invalid_json', 'The request body is not valid JSON');
    }

    // Honeypot: people never see this field. Answer like a success so bots learn nothing.
    if (body?.hp_field) return { status: 201, body: { ok: true } };

    return await saveEnquiry(type, body, getDb());
  } catch (err) {
    // Only configuration and programming errors land here; request data is never logged.
    console.error(`Request failed: ${err.message}`);
    return fail(500, 'server_error', 'Something went wrong');
  }
}
