// The API is a separate site. VITE_API_URL is its address; empty means same origin (the local dev proxy).
export const apiUrl = (path) => `${(import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')}${path}`;
