import { supabase } from './supabaseClient.js';

const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
export const ACCEPT = Object.keys(TYPES).join(',');

// Uploads with the admin's own session. The buckets enforce the same type and size rules.
async function upload(bucketName, folder, file, types, maxMb, kind) {
  if (!types[file.type]) throw new Error(`Choose a ${kind} file.`);
  if (file.size > maxMb * 1024 * 1024) throw new Error(`The file must be ${maxMb} MB or smaller.`);
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${types[file.type]}`;
  const bucket = supabase.storage.from(bucketName);
  const { error } = await bucket.upload(path, file, { contentType: file.type });
  if (error) throw new Error('Could not upload the file. Try again.');
  return bucket.getPublicUrl(path).data.publicUrl;
}

export const uploadImage = (file, productId) => upload('product-images', productId, file, TYPES, 2, 'JPG, PNG or WebP picture');

const DOCUMENTS = { ...TYPES, 'application/pdf': 'pdf' };
export const ACCEPT_DOCUMENT = Object.keys(DOCUMENTS).join(',');
export const uploadSiteFile = (file, folder, { pdf = false } = {}) =>
  upload('site-files', folder, file, pdf ? DOCUMENTS : TYPES, 5, pdf ? 'JPG, PNG, WebP or PDF' : 'JPG, PNG or WebP');
