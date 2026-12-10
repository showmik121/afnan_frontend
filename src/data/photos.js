// Free-to-use photos from Unsplash (https://unsplash.com/license) — hot-linked, no download needed.
const U = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const PHOTOS = {
  plantation: { id: '1701452793324-f89c1cbe572a', by: 'Joshua Kettle', alt: 'Tea plantation on a green hillside' },
  tension: { id: '1631191768010-4f63af7c5a0c', by: 'Mesh', alt: 'Cup of tea on a wooden table' },
  kara: { id: '1634299406775-90f32b656536', by: 'VD Photography', alt: 'Morning tea in a white cup' },
  fu: { id: '1536227661368-deef57acf708', by: 'Julia Florczak', alt: 'Cup of coffee surrounded by beans' },
  'c-orange': { id: '1613478223719-2ab802602423', by: 'Mateusz Feliksik', alt: 'Orange juice with fresh oranges' },
  'c-mango': { id: '1744035355878-222dc04f79f5', by: 'stephan de MARANTHI', alt: 'Fresh ripe mangoes' },
  stall: { id: '1792318970237-3011e0381213', by: 'Rudra Gupta', alt: 'Chai seller at a street stall' },
};
export const photo = (key, w) => U(PHOTOS[key].id, w);
export const CREDITS = [...new Set(['plantation', 'stall'].map((k) => PHOTOS[k].by))];
