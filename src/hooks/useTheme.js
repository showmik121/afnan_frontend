import { useEffect } from 'react';

// Sets the page colour theme (--bg, --deep, --accent) from a product.
export default function useTheme(p) {
  useEffect(() => {
    if (!p) return;
    const r = document.documentElement.style;
    r.setProperty('--bg', p.bg);
    r.setProperty('--deep', p.deep);
    r.setProperty('--accent', p.accent);
  }, [p]);
}
