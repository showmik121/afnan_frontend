import { supabase } from './supabaseClient.js';

const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
export const ACCEPT = Object.keys(TYPES).join(',');
const MAX = 2 * 1024 * 1024;

// Uploads with the admin's own session. The bucket enforces the same type and size rules.
export async function uploadImage(file, productId) {
  if (!TYPES[file.type]) throw new Error('Choose a JPG, PNG or WebP picture.');
  if (file.size > MAX) throw new Error('The picture must be 2 MB or smaller.');
  const path = `${productId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${TYPES[file.type]}`;
  const bucket = supabase.storage.from('product-images');
  const { error } = await bucket.upload(path, file, { contentType: file.type });
  if (error) throw new Error('Could not upload the picture. Try again.');
  return bucket.getPublicUrl(path).data.publicUrl;
}
