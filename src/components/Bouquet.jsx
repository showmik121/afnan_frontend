import { useLayoutEffect, useRef } from 'react';
import { imgFor, isMulti } from '../data/products.js';

// Three sachet sizes fanned out like a bouquet, tied with a ribbon.
const STEMS = [
  { g: 12, h: '84%', r: -25, z: 2 },
  { g: 20, h: '100%', r: 0, z: 1 },
  { g: 14, h: '92%', r: 25, z: 3 },
];
const EASE = 'cubic-bezier(.22,1,.36,1)';

export default function Bouquet({ product: p, selected = 0, animateKey }) {
  const ref = useRef(null);

  // "Bloom" animation whenever the product (or animateKey) changes.
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    box.querySelectorAll('.st').forEach((st, i) => {
      const r = Number(st.dataset.r);
      st.animate(
        [{ transform: 'translateX(-50%) translateY(60px) rotate(0deg)', opacity: 0 }, { transform: `translateX(-50%) rotate(${r}deg)`, opacity: 1 }],
        { duration: 1000, delay: i * 90, easing: EASE, fill: 'backwards' }
      );
    });
    const rib = box.querySelector('.rib');
    rib?.animate([{ opacity: 0, transform: 'translateX(-50%) scale(.6)' }, { opacity: 1, transform: 'translateX(-50%) scale(1)' }], { duration: 600, delay: 450, easing: EASE, fill: 'backwards' });
  }, [p.id, animateKey]);

  if (!isMulti(p)) {
    const s = p.sizes[0];
    return (
      <div className="bq one" ref={ref}>
        <div className="st on" data-r="-6" style={{ '--h': '100%', '--r': '-6deg', '--z': 1 }}>
          <img src={imgFor(p, s)} alt={`${p.name} ${s.g} g sachet`} />
          <span className="sz">{s.g}g</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bq" ref={ref}>
      {STEMS.map((t) => (
        <div key={t.g} className={`st${selected === t.g ? ' on' : ''}`} data-r={t.r} style={{ '--h': t.h, '--r': `${t.r}deg`, '--z': t.z }}>
          <img src={imgFor(p, { g: t.g })} alt={`${p.name} ${t.g} g sachet`} />
          <span className="sz">{t.g}g</span>
        </div>
      ))}
      <span className="rib">12 g · 14 g · 20 g</span>
    </div>
  );
}
