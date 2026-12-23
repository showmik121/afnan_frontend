import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bag, Close, Menu, Search } from './Icons.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/mission', label: 'Mission & vision' },
  { to: '/quality', label: 'Certificates' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/contact', label: 'Contact' },
];

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Affan Food & Beverage, home">
      <img src="/brand/logo-horizontal.webp" alt="Affan Food & Beverage" />
    </Link>
  );
}

export default function Header() {
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const bar = useRef(null);
  const [find, setFind] = useState(false);
  const [q, setQ] = useState('');
  const box = useRef(null);
  const hits = PRODUCTS.filter((p) => `${p.name} ${p.brand} ${p.bn}`.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    if (!find) return undefined;
    const off = (e) => { if (e.key === 'Escape') setFind(false); };
    const out = (e) => { if (box.current && !box.current.contains(e.target) && !e.target.closest('.hdr-search')) setFind(false); };
    document.addEventListener('keydown', off); document.addEventListener('mousedown', out); document.addEventListener('touchstart', out);
    return () => { document.removeEventListener('keydown', off); document.removeEventListener('mousedown', out); document.removeEventListener('touchstart', out); };
  }, [find]);

  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);

  // Close the menu and search whenever the page changes.
  useEffect(() => { setMenu(false); setFind(false); }, [pathname]);

  // Scroll progress bar.
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <>
      <header className="header">
        <div className="wrap">
          <Brand />
          <ul className="nav" aria-label="Main">
            {NAV.map((n) => (
              <li key={n.to}><NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' on' : ''}`}>{n.label}</NavLink></li>
            ))}
          </ul>
          <div className="hdr-actions">
            <button className="hdr-ic hdr-search" onClick={() => { setFind((v) => !v); setQ(''); }} aria-label="Search products" aria-expanded={find}><Search size={19} /></button>
            <Link to="/wholesale" className="hdr-ic hdr-bag" aria-label="Wholesale and dealer orders"><Bag size={19} /></Link>
            <Link to="/contact" className="btn btn-primary hdr-cta">Order Now</Link>
            <button className="menu-btn" onClick={() => setMenu(true)} aria-label="Open menu"><Menu size={20} /></button>
          </div>
          <div className="progress" aria-hidden="true"><i ref={bar} /></div>
        </div>
        {find && (
          <div className="hdr-pw">
            <div className="hdr-panel" ref={box} role="dialog" aria-label="Search products">
              <div className="hdr-sbox"><Search size={18} /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products — Tension, Kara, Fu…" aria-label="Search products" /></div>
              <ul>
                {hits.map((p) => (
                  <li key={p.id}>
                    <Link to={`/products?p=${p.id}`} onClick={() => setFind(false)}>
                      <img src={imgFor(p)} alt="" /><span><b>{p.name}</b><small>{p.type}</small></span>
                    </Link>
                  </li>
                ))}
                {!hits.length && <li className="none">No product found. <Link to="/contact" onClick={() => setFind(false)}>Ask us</Link></li>}
              </ul>
            </div>
          </div>
        )}
      </header>

      <div className={`mnav${menu ? ' open' : ''}`} aria-hidden={!menu}>
        <div className="mnav-h">
          <Brand />
          <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><Close size={20} /></button>
        </div>
        <nav className="mnav-b" aria-label="Mobile">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={() => setMenu(false)}>{n.label}</NavLink>)}
        </nav>
        <div className="mnav-f">
          <Link to="/products" onClick={() => setMenu(false)} className="btn btn-primary btn-block">Explore products</Link>
          <Link to="/wholesale" onClick={() => setMenu(false)} className="btn btn-outline btn-block">Become a dealer</Link>
        </div>
      </div>
    </>
  );
}
