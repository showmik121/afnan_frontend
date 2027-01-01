// Validation and storage shared by the Express server and the Netlify function.
import { fail } from './http.js';

const FORMS = {
  contact: { table: 'contact_messages', fields: { name: 100, phone: 20, email: 200, topic: 100, subject: 200, msg: 2000 }, required: ['name', 'phone'] },
  dealer: { table: 'dealer_enquiries', fields: { name: 100, phone: 20, shop: 200, area: 200, biz: 100, qty: 50, msg: 2000 }, required: ['name', 'phone', 'area'] },
};

const PHONE_RE = /^01[3-9]\d{8}$/;

export async function saveEnquiry(type, body, db) {
  if (!Object.hasOwn(FORMS, type)) return fail(404, 'not_found', 'Unknown form');
  const { table, fields, required } = FORMS[type];
  const input = body && typeof body === 'object' ? body : {};

  const row = {};
  for (const [field, max] of Object.entries(fields)) {
    const value = typeof input[field] === 'string' ? input[field].trim() : '';
    if (value.length > max) return fail(400, 'validation_error', `${field} is too long`, field);
    row[field] = value;
  }
  row.phone = row.phone.replace(/\D/g, '');

  const missing = required.find((field) => !row[field]);
  if (missing) return fail(400, 'validation_error', `${missing} is required`, missing);
  if (!PHONE_RE.test(row.phone)) return fail(400, 'validation_error', 'phone is not a valid mobile number', 'phone');

  const { error } = await db.from(table).insert(row);
  if (error) {
    console.error(`Saving to ${table} failed:`, error.code || 'no code'); // the message can quote row values
    return fail(502, 'save_failed', 'Could not save your message');
  }
  return { status: 201, body: { ok: true } };
}
