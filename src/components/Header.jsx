import { useEffect, useRef, useState } from 'react';
import { Close, Menu } from './Icons.jsx';

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our story' },
  { id: 'products', label: 'Products' },
  { id: 'mission', label: 'Mission & vision' },
  { id: 'wholesale', label: 'Wholesale' },
  { id: 'contact', label: 'Contact' },
];

function Brand() {
  return (
    <a href="/#home" className="brand" aria-label="Affan Food & Beverage, home">
      <img src="/brand/logo-horizontal.webp" alt="Affan Food & Beverage" />
    </a>
  );
}

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  const bar = useRef(null);

  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);

  // Scroll progress bar + scroll-spy for the section links.
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const secs = [...document.querySelectorAll('main section[id]')];
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' })
      : null;
    secs.forEach((s) => io && io.observe(s));
    return () => { window.removeEventListener('scroll', onScroll); io && io.disconnect(); };
  }, []);

  return (
    <>
      <header className="header">
        <div className="wrap">
          <Brand />
          <ul className="nav" aria-label="Main">
            {NAV.map((n) => (
              <li key={n.id}><a href={`/#${n.id}`} className={`nav-link${active === n.id ? ' on' : ''}`}>{n.label}</a></li>
            ))}
          </ul>
          <div className="hdr-actions">
            <a href="/#contact" className="btn btn-primary hdr-cta">Contact us</a>
            <button className="menu-btn" onClick={() => setMenu(true)} aria-label="Open menu"><Menu size={20} /></button>
          </div>
          <div className="progress" aria-hidden="true"><i ref={bar} /></div>
        </div>
      </header>

      <div className={`mnav${menu ? ' open' : ''}`} aria-hidden={!menu}>
        <div className="mnav-h">
          <Brand />
          <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><Close size={20} /></button>
        </div>
        <nav className="mnav-b" aria-label="Mobile">
          {NAV.map((n) => <a key={n.id} href={`/#${n.id}`} onClick={() => setMenu(false)}>{n.label}</a>)}
        </nav>
        <div className="mnav-f">
          <a href="/#products" onClick={() => setMenu(false)} className="btn btn-primary btn-block">Explore products</a>
          <a href="/#wholesale" onClick={() => setMenu(false)} className="btn btn-outline btn-block">Become a dealer</a>
        </div>
      </div>
    </>
  );
}
