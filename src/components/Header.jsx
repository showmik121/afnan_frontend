import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { Bag, ChevronDown, Close, Mail, Menu, Phone, Pin } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { COMPANY, PRODUCTS, imgFor } from '../data/products.js';

export const NAV = [
  { to: '/', label: 'Home', end: true },
  {
    to: '/about', label: 'About us', children: [
      { to: '/about', label: 'Our company', sub: 'Who we are and what we make' },
      { to: '/about/mission-vision', label: 'Mission & vision', sub: 'What drives us' },
      { to: '/about/quality', label: 'Quality & safety', sub: 'What is printed on every pack' },
    ],
  },
  {
    to: '/brands', label: 'Our brands', children: [
      ...PRODUCTS.map((p) => ({ to: `/product/${p.id}`, label: p.name, sub: p.bn, img: imgFor(p) })),
      { to: '/brands', label: 'All brands', sub: 'Compare the full range' },
    ],
  },
  { to: '/shop', label: 'Shop' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { count, openDrawer } = useCart();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [pop, setPop] = useState(false);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
  }, [menu]);
  useEffect(() => {
    if (!count) return;
    setPop(true);
    const t = setTimeout(() => setPop(false), 300);
    return () => clearTimeout(t);
  }, [count]);

  const isActive = (item) =>
    item.end ? pathname === item.to : pathname.startsWith(item.to) || (item.children || []).some((c) => pathname.startsWith(c.to));

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div className="topbar-l">
            <span><Phone size={14} />{COMPANY.phone}</span>
            <span className="hide-m"><Mail size={14} />{COMPANY.email}</span>
          </div>
          <div className="topbar-r">
            <span><Pin size={14} />{COMPANY.address}</span>
            <Link to="/wholesale">Become a dealer</Link>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="wrap">
          <Logo />
          <ul className="nav" aria-label="Main">
            {NAV.map((item) => (
              <li key={item.to + item.label}>
                {item.children ? (
                  <>
                    <Link to={item.to} className={`nav-link${isActive(item) ? ' on' : ''}`} aria-haspopup="true">
                      {item.label}<ChevronDown size={14} />
                    </Link>
                    <div className="dd" role="menu">
                      {item.children.map((c) => (
                        <Link key={c.to + c.label} to={c.to} role="menuitem">
                          {c.img && <img src={c.img} alt="" />}
                          <span>{c.label}<small className={c.img ? 'bn' : undefined}>{c.sub}</small></span>
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <NavLink to={item.to} end={item.end} className={({ isActive: a }) => `nav-link${a ? ' on' : ''}`}>{item.label}</NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="hdr-actions">
            <button className="cart-btn" onClick={openDrawer} aria-label={`Open cart, ${count} items`}>
              <Bag /><span className="lbl">Cart</span><span className={`badge${pop ? ' pop' : ''}`}>{count}</span>
            </button>
            <Link to="/shop" className="btn btn-primary hdr-cta">Order now</Link>
            <button className="menu-btn" onClick={() => setMenu(true)} aria-label="Open menu"><Menu size={20} /></button>
          </div>
        </div>
      </header>

      <div className={`mnav${menu ? ' open' : ''}`} aria-hidden={!menu}>
        <div className="mnav-h">
          <Logo />
          <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><Close size={20} /></button>
        </div>
        <nav className="mnav-b" aria-label="Mobile">
          {NAV.map((item) => item.children ? (
            <details key={item.label}>
              <summary>{item.label}<ChevronDown size={18} /></summary>
              {item.children.map((c) => <Link key={c.to + c.label} to={c.to}>{c.label}</Link>)}
            </details>
          ) : (
            <Link key={item.label} to={item.to}>{item.label}</Link>
          ))}
          <Link to="/faq">FAQ</Link>
        </nav>
        <div className="mnav-f">
          <Link to="/shop" className="btn btn-primary btn-block">Order now</Link>
          <Link to="/wholesale" className="btn btn-outline btn-block">Become a dealer</Link>
        </div>
      </div>
    </>
  );
}
