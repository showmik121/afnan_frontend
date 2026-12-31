import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// One quiet effect: packs marked .nv-turn lean a little as the page scrolls past them.
export default function Motion() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = [...document.querySelectorAll('.nv-turn')];
    let raf = 0;
    const run = () => {
      raf = 0;
      const h = window.innerHeight;
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / h));
        el.style.setProperty('--p', p.toFixed(3));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); if (raf) cancelAnimationFrame(raf); };
  }, [pathname]);
  return null;
}
