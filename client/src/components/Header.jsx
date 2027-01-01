import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Close, Menu, Search } from './Icons.jsx';
import { CATEGORY_LABEL, imgFor } from '../data/products.js';
import { useProducts } from '../data/catalogue.jsx';

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products', menu: true },
  { to: '/mission', label: 'Mission & vision' },
  { to: '/quality', label: 'Certificates' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/contact', label: 'Contact' },
];
const LINES = ['tea', 'coffee', 'drink'];

function Brand() {
  return (
    <Link to="/" className="cl-brand" aria-label="Affan Food & Beverage, home">
      <img src="/brand/logo-horizontal.webp" alt="Affan Food & Beverage" />
    </Link>
  );
}

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [find, setFind] = useState(false);
  const [q, setQ] = useState('');
  const { pathname } = useLocation();
  const { products } = useProducts();
  const box = useRef(null);
  const hits = products.filter((p) => `${p.name} ${p.brand} ${p.bn || ''}`.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    if (!find) return undefined;
    const off = (e) => { if (e.key === 'Escape') setFind(false); };
    const out = (e) => { if (box.current && !box.current.contains(e.target) && !e.target.closest('.cl-search-btn')) setFind(false); };
    document.addEventListener('keydown', off); document.addEventListener('mousedown', out); document.addEventListener('touchstart', out);
    return () => { document.removeEventListener('keydown', off); document.removeEventListener('mousedown', out); document.removeEventListener('touchstart', out); };
  }, [find]);
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);
  useEffect(() => { setMenu(false); setFind(false); }, [pathname]);

  return (
    <>
      <header className="cl-hdr">
        <div className="cl-hdr-in">
          <Brand />
          <nav aria-label="Main" className="cl-nav">
            {NAV.map((n) => (
              <div key={n.to} className={`cl-nav-i${n.menu ? ' has-dd' : ''}`}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `cl-nav-a${isActive ? ' on' : ''}`}>{n.label}</NavLink>
                {n.menu && (
                  <div className="cl-dd">
                    {LINES.map((l) => (
                      <div key={l}>
                        <b>{CATEGORY_LABEL[l]}</b>
                        {products.filter((p) => p.cat === l).map((p) => <Link key={p.id} to={`/products/${p.id}`}>{p.name}</Link>)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="cl-hdr-r">
            <button className="cl-ic cl-search-btn" onClick={() => { setFind((v) => !v); setQ(''); }} aria-label="Search products" aria-expanded={find}><Search size={18} /></button>
            <Link to="/contact" className="cl-btn cl-hdr-cta">Enquire</Link>
            <button className="cl-ic cl-menu-btn" onClick={() => setMenu(true)} aria-label="Open menu"><Menu size={20} /></button>
          </div>
        </div>
        {find && (
          <div className="cl-find">
            <div className="cl-find-in" ref={box} role="dialog" aria-label="Search products">
              <div className="cl-find-box"><Search size={18} /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products: Tension, Kara, Fu…" aria-label="Search products" /></div>
              <ul>
                {hits.map((p) => (
                  <li key={p.id}>
                    <Link to={`/products/${p.id}`} onClick={() => setFind(false)}>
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

      <div className={`cl-m${menu ? ' open' : ''}`} aria-hidden={!menu}>
        <div className="cl-m-h">
          <Brand />
          <button className="cl-ic" onClick={() => setMenu(false)} aria-label="Close menu"><Close size={20} /></button>
        </div>
        <nav className="cl-m-b" aria-label="Mobile">
          {NAV.map((n) => (
            <div key={n.to}>
              <NavLink to={n.to} end={n.to === '/'} onClick={() => setMenu(false)}>{n.label}</NavLink>
              {n.menu && products.map((p) => <Link key={p.id} className="sub" to={`/products/${p.id}`} onClick={() => setMenu(false)}>{p.name}</Link>)}
            </div>
          ))}
        </nav>
        <div className="cl-m-f">
          <Link to="/contact" onClick={() => setMenu(false)} className="cl-btn">Enquire</Link>
          <Link to="/wholesale" onClick={() => setMenu(false)} className="cl-btn ghost">Become a dealer</Link>
        </div>
      </div>
    </>
  );
}
