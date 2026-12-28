import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// 3D motion layer: staggered 3D reveal on scroll, pointer tilt + glare on cards,
// hero depth (pointer + scroll parallax). Everything is off for reduced-motion users.
const REVEAL = '.cl-head,.cl-hero-copy,.cl-card,.cl-line-t,.cl-panel,.cl-fact,.cl-trust-chip,.hw li,.ap-tl li,.ap-stats>div,.ap-facts,.cl-contact-card,.ct-cards>div,.ws-ben>div,.fq details,.qp-grp,.cl-pd-media,.cl-pd-info,.mvp-card';
const TILT = '.cl-card,.cl-line-t,.cl-panel,.hw li,.ap-tl li,.ws-ben>div,.ct-cards>div';

export default function Motion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = [...document.querySelectorAll(REVEAL)].filter((el) => !el.classList.contains('mo'));
    if (reduce || !('IntersectionObserver' in window)) return undefined;
    const seen = new Map();
    els.forEach((el) => {
      const p = el.parentElement;
      const n = seen.get(p) || 0;
      seen.set(p, n + 1);
      el.style.setProperty('--d', `${Math.min(n, 6) * 80}ms`);
      el.classList.add('mo');
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      setTimeout(() => e.target.classList.add('settled'), 1300);
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let raf = 0;
    const root = document.documentElement;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        root.style.setProperty('--sy', String(Math.min(y, 900)));
        document.body.classList.toggle('scrolled', y > 8);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let tiltEl = null;
    const onMove = (e) => {
      if (!fine) return;
      const t = e.target.closest ? e.target.closest(TILT) : null;
      if (tiltEl && tiltEl !== t) { tiltEl.style.setProperty('--rx', '0deg'); tiltEl.style.setProperty('--ry', '0deg'); tiltEl.classList.remove('tilting'); }
      tiltEl = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        t.style.setProperty('--ry', `${((x - 0.5) * 12).toFixed(2)}deg`);
        t.style.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`);
        t.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        t.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        t.classList.add('tilting');
      }
      const hero = e.target.closest ? e.target.closest('.cl-hero,.cl-pd-media') : null;
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--px', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        hero.style.setProperty('--py', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
      }
    };
    const onLeave = (e) => {
      const t = e.target;
      if (t && t.matches && t.matches(TILT)) { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); t.classList.remove('tilting'); }
      if (t && t.matches && t.matches('.cl-hero,.cl-pd-media')) { t.style.setProperty('--px', '0'); t.style.setProperty('--py', '0'); }
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onLeave, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
