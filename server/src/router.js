// Every API request goes through here, from both Express and the Netlify function.
import { saveEnquiry } from './enquiries.js';
import { requireAdmin } from './auth.js';
import { publicProducts, adminProducts, saveProduct, setHidden, reorderProducts } from './catalogue.js';
import { publicSettings, adminSettings, saveSetting } from './settings.js';
import { countNew, listEnquiries, updateEnquiry, exportEnquiries } from './inbox.js';
import { fail } from './http.js';
import { storageUrl } from './supabase.js';

export const MAX_BODY_BYTES = 20 * 1024;

export const tooLarge = () => fail(413, 'payload_too_large', 'The request is too large');

const readJson = (text) => {
  try {
    return { body: JSON.parse(text) };
  } catch {
    return { error: fail(400, 'invalid_json', 'The request body is not valid JSON') };
  }
};

async function handleProducts({ method, path, text }, db, storageUrl) {
  const id = /^\/api\/admin\/products\/([a-z0-9-]{1,40})$/.exec(path)?.[1];
  const withBody = (run) => {
    if (Buffer.byteLength(text) > MAX_BODY_BYTES) return tooLarge();
    const { body, error } = readJson(text);
    return error || run(body);
  };
  if (path === '/api/admin/products') {
    if (method === 'GET') return adminProducts(db);
    if (method === 'POST') return withBody((body) => saveProduct(db, body, storageUrl));
  } else if (id) {
    if (method === 'PUT') return withBody((body) => saveProduct(db, body, storageUrl, id));
    if (method === 'PATCH') return withBody((body) => setHidden(db, id, body));
  } else if (path === '/api/admin/product-order') {
    if (method === 'PUT') return withBody((body) => reorderProducts(db, body));
  } else {
    return fail(404, 'not_found', 'Not found');
  }
  return fail(405, 'method_not_allowed', 'Method not allowed');
}

function handleSettings({ method, path, text }, db) {
  const key = /^\/api\/admin\/settings\/([a-z]{1,20})$/.exec(path)?.[1];
  if (path === '/api/admin/settings') return method === 'GET' ? adminSettings(db) : fail(405, 'method_not_allowed', 'Use GET');
  if (!key) return fail(404, 'not_found', 'Not found');
  if (method !== 'PUT') return fail(405, 'method_not_allowed', 'Use PUT');
  if (Buffer.byteLength(text) > MAX_BODY_BYTES) return tooLarge();
  const { body, error } = readJson(text);
  return error || saveSetting(db, key, body, storageUrl());
}

async function handleAdmin(request, adminDeps) {
  const { method, path, query, text, authorization } = request;
  // Access is checked first, so strangers cannot probe which admin paths exist.
  const access = await requireAdmin(authorization, adminDeps);
  if (access.error) return access.error;
  const { user, db } = access;
  const get = (run) => (method === 'GET' ? run() : fail(405, 'method_not_allowed', 'Use GET'));

  if (path === '/api/admin/me') return get(() => ({ status: 200, body: { user: { email: user.email, role: user.role } } }));
  if (path === '/api/admin/counts') return get(() => countNew(db));

  if (path.startsWith('/api/admin/settings')) return handleSettings(request, db);
  if (path.startsWith('/api/admin/product')) return handleProducts(request, db, storageUrl());

  const [, kind, rest] = /^\/api\/admin\/(contact|dealer)(?:\/(export\.csv|\d{1,15}))?$/.exec(path) || [];
  if (!kind) return fail(404, 'not_found', 'Not found');
  const params = new URLSearchParams(query);
  if (!rest) return get(() => listEnquiries(db, kind, params));
  if (rest === 'export.csv') return get(() => exportEnquiries(db, kind, params));

  if (method !== 'PATCH') return fail(405, 'method_not_allowed', 'Use PATCH');
  if (Buffer.byteLength(text) > MAX_BODY_BYTES) return tooLarge();
  const { body, error } = readJson(text);
  return error || updateEnquiry(db, kind, rest, body);
}

export async function handleRequest(request, getDb, adminDeps) {
  const { method, path, text } = request;
  try {
    if (path.startsWith('/api/admin/')) return await handleAdmin(request, adminDeps);
    if (path === '/api/settings') return method === 'GET' ? await publicSettings(getDb()) : fail(405, 'method_not_allowed', 'Use GET');
    if (path === '/api/products') return method === 'GET' ? await publicProducts(getDb()) : fail(405, 'method_not_allowed', 'Use GET');

    const type = /^\/api\/(contact|dealer)\/?$/.exec(path)?.[1];
    if (!type) return fail(404, 'not_found', 'Not found');
    if (method !== 'POST') return fail(405, 'method_not_allowed', 'Use POST');
    if (Buffer.byteLength(text) > MAX_BODY_BYTES) return tooLarge();

    const { body, error } = readJson(text);
    if (error) return error;

    // Honeypot: people never see this field. Answer like a success so bots learn nothing.
    if (body?.hp_field) return { status: 201, body: { ok: true } };

    return await saveEnquiry(type, body, getDb());
  } catch (err) {
    // Only configuration and programming errors land here; request data is never logged.
    console.error(`Request failed: ${err.message}`);
    return fail(500, 'server_error', 'Something went wrong');
  }
}
