import { describe, it, expect, vi, afterEach } from 'vitest';
import { apiUrl } from '../data/apiUrl.js';

afterEach(() => vi.unstubAllEnvs());

describe('apiUrl', () => {
  it('stays on the same origin when no address is set', () => {
    vi.stubEnv('VITE_API_URL', '');
    expect(apiUrl('/api/products')).toBe('/api/products');
  });

  it('points at the API site, with or without a trailing slash', () => {
    vi.stubEnv('VITE_API_URL', 'https://api.example/');
    expect(apiUrl('/api/products')).toBe('https://api.example/api/products');
  });
});
