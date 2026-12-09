import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { Bag, Close, Menu } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';

const LINKS = [
  ['/', 'Home'],
  ['/shop', 'Shop'],
  ['/about', 'Our Story'],
  ['/contact', 'Wholesale'],
];

export default function Header() {
  const { count, openDrawer } = useCart();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [pop, setPop] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!count) return;
    setPop(true);
    const t = setTimeout(() => setPop(false), 300);
    return () => clearTimeout(t);
  }, [count]);

  const solid = scrolled || pathname !== '/';

  return (
    <>
      <header className={`hdr${solid ? ' solid' : ''}`}>
        <div className="wrap">
          <Logo />
          <nav className="nav" aria-label="Main">
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="hdr-r">
            <button className="cart-btn" onClick={openDrawer} aria-label={`Open cart, ${count} items`}>
              <Bag />
              <span className="hide-s">Cart</span>
              <span className={`cart-badge${pop ? ' pop' : ''}`}>{count}</span>
            </button>
            <button className="icon-btn menu-btn" onClick={() => setMenu(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mnav${menu ? ' open' : ''}`} aria-hidden={!menu}>
        <button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><Close size={20} /></button>
        {LINKS.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
      </div>
    </>
  );
}
