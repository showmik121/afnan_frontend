// Validation and storage shared by the Express server and the Netlify function.
const FORMS = {
  contact: { table: 'contact_messages', fields: { name: 100, phone: 20, email: 200, topic: 100, subject: 200, msg: 2000 }, required: ['name', 'phone'] },
  dealer: { table: 'dealer_enquiries', fields: { name: 100, phone: 20, shop: 200, area: 200, biz: 100, qty: 50, msg: 2000 }, required: ['name', 'phone', 'area'] },
};

const PHONE_RE = /^01[3-9]\d{8}$/;

export async function saveEnquiry(type, body, db) {
  if (!Object.hasOwn(FORMS, type)) return { status: 404, body: { error: 'Unknown form' } };
  const { table, fields, required } = FORMS[type];
  const input = body && typeof body === 'object' ? body : {};

  const row = {};
  for (const [field, max] of Object.entries(fields)) {
    const value = typeof input[field] === 'string' ? input[field].trim() : '';
    if (value.length > max) return { status: 400, body: { error: `${field} is too long` } };
    row[field] = value;
  }
  row.phone = row.phone.replace(/\D/g, '');

  const missing = required.find((field) => !row[field]);
  if (missing) return { status: 400, body: { error: `${missing} is required` } };
  if (!PHONE_RE.test(row.phone)) return { status: 400, body: { error: 'phone is not a valid mobile number' } };

  const { error } = await db.from(table).insert(row);
  if (error) {
    console.error(`Saving to ${table} failed:`, error.message);
    return { status: 502, body: { error: 'Could not save your message' } };
  }
  return { status: 201, body: { ok: true } };
}
