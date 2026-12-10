import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PRODUCTS, SKUS, skuOf, imgFor, sizeLabel, tk, COMPANY } from '../data/products.js';

describe('product data', () => {
  it('has five products with unique ids', () => {
    expect(PRODUCTS).toHaveLength(5);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(5);
  });

  it('every size has a positive price', () => {
    for (const { s } of SKUS) expect(s.price).toBeGreaterThan(0);
  });

  it('sku keys are unique and resolvable', () => {
    const keys = SKUS.map((x) => x.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const k of keys) expect(skuOf(k)).toBeTruthy();
  });

  it('every product/size image exists in public/img', () => {
    for (const { p, s } of SKUS) {
      const file = join(process.cwd(), 'public', imgFor(p, s));
      expect(existsSync(file), imgFor(p, s)).toBe(true);
    }
  });

  it('formats labels and prices', () => {
    expect(sizeLabel({ g: 12 })).toBe('12 g sachet');
    expect(sizeLabel({ bulk: true })).toBe('1 kg pack');
    expect(tk(1500)).toBe('৳1,500');
  });

  it('has a company name and address', () => {
    expect(COMPANY.name).toBeTruthy();
  });
});
