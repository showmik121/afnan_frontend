// Admin inbox. `db` is the signed-in admin's client, so Row Level Security applies to every query.
import { fail } from './http.js';

export const PAGE_SIZE = 25;
const EXPORT_LIMIT = 5000;
const CHUNK = 1000; // Supabase returns at most this many rows per request
const STATUSES = ['new', 'contacted', 'closed', 'spam'];
const NOTE_MAX = 2000;

const COMMON = ['id', 'created_at', 'name', 'phone', 'status', 'admin_note', 'updated_at', 'msg'];
export const KINDS = {
  contact: { table: 'contact_messages', extra: ['email', 'topic', 'subject'] },
  dealer: { table: 'dealer_enquiries', extra: ['shop', 'area', 'biz', 'qty'] },
};
const columns = (kind) => [...COMMON, ...KINDS[kind].extra].join(',');

const invalid = (field) => fail(400, 'validation_error', `${field} is not valid`, field);
const dbFailed = (what, error) => {
  console.error(`${what} failed: ${error.code || 'no code'}`); // the message can quote row values
  return fail(502, 'query_failed', 'Could not reach the database');
};

// Dates are Bangladesh days.
const dayStart = (day) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const date = new Date(`${day}T00:00:00+06:00`);
  const roundTrip = new Date(`${day}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && roundTrip.toISOString().startsWith(day) ? date : null;
};

function readFilters(params) {
  const status = params.get('status') || '';
  if (status && status !== 'all' && !STATUSES.includes(status)) return { error: invalid('status') };
  const filters = { status };

  for (const key of ['from', 'to']) {
    const value = params.get(key);
    if (!value) continue;
    const date = dayStart(value);
    if (!date) return { error: invalid(key) };
    // "to" includes that whole day.
    filters[key] = new Date(date.getTime() + (key === 'to' ? 86400000 : 0)).toISOString();
  }

  // Quotes, backslashes and wildcards are removed so the term stays inside its quoted filter value.
  let term = (params.get('q') || '').replace(/["\\*%_]/g, '').trim().slice(0, 100);
  if (/^[\d\s+-]+$/.test(term)) term = term.replace(/\D/g, '').replace(/^880/, '0');
  filters.q = term;
  return { filters };
}

function query(db, kind, { status, from, to, q }) {
  let rows = db.from(KINDS[kind].table).select(columns(kind), { count: 'exact' });
  if (!status) rows = rows.neq('status', 'spam'); // default view
  else if (status !== 'all') rows = rows.eq('status', status);
  if (from) rows = rows.gte('created_at', from);
  if (to) rows = rows.lt('created_at', to);
  if (q) rows = rows.or(`name.ilike."*${q}*",phone.ilike."*${q}*"`);
  return rows.order('created_at', { ascending: false }).order('id', { ascending: false });
}

export async function countNew(db) {
  const counts = {};
  for (const [kind, { table }] of Object.entries(KINDS)) {
    const { count, error } = await db.from(table).select('id', { count: 'exact', head: true }).eq('status', 'new');
    if (error) return dbFailed(`Counting ${table}`, error);
    counts[kind] = count || 0;
  }
  return { status: 200, body: counts };
}

export async function listEnquiries(db, kind, params) {
  const { filters, error: bad } = readFilters(params);
  if (bad) return bad;
  const page = Number(params.get('page') || 1);
  if (!Number.isInteger(page) || page < 1 || page > 10000) return invalid('page');

  const { data, count, error } = await query(db, kind, filters).range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  // PGRST103: the page is past the last row.
  if (error?.code === 'PGRST103') return { status: 200, body: { items: [], total: 0, page, pageSize: PAGE_SIZE } };
  if (error) return dbFailed(`Listing ${kind}`, error);
  return { status: 200, body: { items: data, total: count || 0, page, pageSize: PAGE_SIZE } };
}

export async function updateEnquiry(db, kind, id, body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return invalid('body');
  const unknown = Object.keys(body).find((key) => key !== 'status' && key !== 'admin_note');
  if (unknown) return fail(400, 'validation_error', `${unknown} cannot be changed`, unknown);

  const patch = {};
  if ('status' in body) {
    if (!STATUSES.includes(body.status)) return invalid('status');
    patch.status = body.status;
  }
  if ('admin_note' in body) {
    if (typeof body.admin_note !== 'string' || body.admin_note.trim().length > NOTE_MAX) return invalid('admin_note');
    patch.admin_note = body.admin_note.trim() || null;
  }
  if (!Object.keys(patch).length) return invalid('body');

  const { data, error } = await db.from(KINDS[kind].table).update(patch).eq('id', id).select(columns(kind)).maybeSingle();
  if (error) return dbFailed(`Updating ${kind}`, error);
  if (!data) return fail(404, 'not_found', 'This message no longer exists');
  return { status: 200, body: { item: data } };
}

// A leading = + - @ would be run as a formula by spreadsheet apps.
export const csvCell = (value) => {
  let text = value == null ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

const localTime = (iso) => new Date(new Date(iso).getTime() + 6 * 3600000).toISOString().slice(0, 16).replace('T', ' ');

export async function exportEnquiries(db, kind, params) {
  const { filters, error: bad } = readFilters(params);
  if (bad) return bad;

  const rows = [];
  let total = 0;
  while (rows.length < EXPORT_LIMIT) {
    const { data, count, error } = await query(db, kind, filters).range(rows.length, rows.length + CHUNK - 1);
    if (error) return dbFailed(`Exporting ${kind}`, error);
    total = count || 0;
    rows.push(...data);
    if (!data.length || rows.length >= total) break;
  }

  const fields = ['created_at', 'name', 'phone', ...KINDS[kind].extra, 'msg', 'status', 'admin_note'];
  const line = (row) => fields.map((field) => {
    if (field === 'created_at') return csvCell(localTime(row[field]));
    // The hyphen stops spreadsheets from dropping the leading zero.
    if (field === 'phone') return csvCell(String(row.phone).replace(/^(\d{5})(\d+)$/, '$1-$2'));
    return csvCell(row[field]);
  }).join(',');
  // The byte order mark makes Excel read Bangla correctly.
  const csv = `\uFEFF${[fields.join(','), ...rows.map(line)].join('\r\n')}\r\n`;
  return { status: 200, body: { csv, filename: `${kind}-${localTime(new Date().toISOString()).slice(0, 10)}.csv`, truncated: total > rows.length } };
}
