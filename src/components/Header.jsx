import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { Bag, Close, Menu } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About us' },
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


  return (
    <>
      <header className="header">
        <div className="wrap">
          <Logo />
          <ul className="nav" aria-label="Main">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={({ isActive }) => `nav-link${isActive ? ' on' : ''}`}>{item.label}</NavLink>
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
          {NAV.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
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
