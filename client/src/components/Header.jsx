import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bag, ChevronDown, Close, Menu, Phone, Search, Store } from './Icons.jsx';
import { PRODUCTS, findSkus, imgFor, sizeLabel, tk } from '../data/products.js';
import { useCart } from '../context/Cart.jsx';

const SHOP = [
  { to: '/products', label: 'All products' },
  { to: '/products?cat=tea', label: 'Tea', cat: 'tea' },
  { to: '/products?cat=coffee', label: 'Coffee' },
  { to: '/products?cat=drink', label: 'Fruit drinks', cat: 'drink' },
  { to: '/products?cat=bulk', label: '1 kg packs' },
];
const MORE = [
  { to: '/about', label: 'About us' },
  { to: '/mission', label: 'Mission & vision' },
  { to: '/quality', label: 'Certificates' },
  { to: '/contact#faq', label: 'FAQ' },
];
const COMPANY_NAV = [{ to: '/about', label: 'About' }, { to: '/mission', label: 'Mission & vision' }, { to: '/quality', label: 'Certificates' }];

const Brand = () => <Link to="/" className="sh-brand" aria-label="Affan Food & Beverage, home"><img src="/brand/logo-horizontal.webp" alt="Affan Food & Beverage" /></Link>;

function SearchBox() {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const go = useNavigate();
  const loc = useLocation();
  const hits = q.trim() ? findSkus(q).slice(0, 6) : [];
  useEffect(() => { setOpen(false); }, [loc]);
  useEffect(() => {
    const out = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, []);
  return (
    <form className="sh-search" role="search" ref={box} onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(`/products?q=${encodeURIComponent(q.trim())}`); }} onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>
      <input id="site-search" type="search" autoComplete="off" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder="Search products" aria-label="Search products" />
      <button aria-label="Search"><Search size={20} /></button>
      {open && q.trim() && (
        <ul>
          {hits.map(({ p, s, key }) => <li key={key}><Link to={`/products/${p.id}?size=${s.g}`}><img src={imgFor(p, s)} alt="" /><span>{p.name}<small>{sizeLabel(s)}</small></span><b>{tk(s.price)}</b></Link></li>)}
          {!hits.length && <li className="none">No product found</li>}
        </ul>
      )}
    </form>
  );
}

export default function Header() {
  const [menu, setMenu] = useState(false);
  const { count, setOpen } = useCart();
  const loc = useLocation();
  const here = loc.pathname + loc.search;
  useEffect(() => { setMenu(false); }, [loc]);
  useEffect(() => {
    if (!menu) return undefined;
    document.body.style.overflow = 'hidden';
    const esc = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', esc); };
  }, [menu]);
  const focusSearch = () => { window.scrollTo({ top: 0 }); document.getElementById('site-search')?.focus(); };

  return (
    <>
      <header className="sh-top">
        <div className="cl-wrap">
          <Brand />
          <SearchBox />
          <div className="sh-icons">
            <Link to="/wholesale"><Store size={23} />Wholesale</Link>
            <Link to="/contact"><Phone size={23} />Contact</Link>
            <button type="button" onClick={() => setOpen(true)}><Bag size={23} /><i>{count}</i>Cart</button>
            <div className="sh-more"><button type="button" aria-haspopup="true"><Menu size={23} />More</button><div>{MORE.map((m) => <Link key={m.to} to={m.to}>{m.label}</Link>)}</div></div>
          </div>
        </div>
      </header>

      <nav className="sh-nav" aria-label="Main">
        <ul className="cl-wrap">
          {SHOP.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className={here === n.to ? 'on' : ''}>{n.label}{n.cat && <ChevronDown size={15} />}</Link>
              {n.cat && <div>{PRODUCTS.filter((p) => p.cat === n.cat).map((p) => <Link key={p.id} to={`/products/${p.id}`}>{p.name}</Link>)}</div>}
            </li>
          ))}
          <li className="gap" />
          {COMPANY_NAV.map((n) => <li key={n.to}><NavLink to={n.to} className={({ isActive }) => (isActive ? 'on' : '')}>{n.label}</NavLink></li>)}
        </ul>
      </nav>

      {menu && (
        <div className="sh-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <header><Brand /><button type="button" onClick={() => setMenu(false)} aria-label="Close menu"><Close size={22} /></button></header>
          <div>
            <h2>Shop</h2>
            {SHOP.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
            <h2>Affan</h2>
            {[{ to: '/wholesale', label: 'Wholesale' }, ...MORE, { to: '/contact', label: 'Contact' }].map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          </div>
        </div>
      )}

      <nav className="sh-tabs" aria-label="Quick links">
        <NavLink to="/" end><Store size={21} />Home</NavLink>
        <button type="button" onClick={() => setMenu(true)}><Menu size={21} />Menu</button>
        <button type="button" className="mid" onClick={() => { setMenu(false); setOpen(true); }}><Bag size={22} /><i>{count}</i>Cart</button>
        <button type="button" onClick={() => { setMenu(false); focusSearch(); }}><Search size={21} />Search</button>
        <NavLink to="/contact"><Phone size={21} />Contact</NavLink>
      </nav>
    </>
  );
}
