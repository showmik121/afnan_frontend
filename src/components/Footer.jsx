import { Link } from 'react-router-dom';
import { Chat, Clock, Facebook, Mail, Phone, Pin, Youtube } from './Icons.jsx';
import { COMPANY } from '../data/products.js';
import { useSettings } from '../data/settings.jsx';
import { useProducts } from '../data/catalogue.jsx';

export default function Footer() {
  const { products } = useProducts();
  const { company } = useSettings();
  return (
    <footer className="cl-foot">
      <div className="cl-wrap cl-foot-top">
        <div>
          <Link to="/" aria-label="Affan Food & Beverage, home"><img className="cl-foot-logo" src="/brand/logo-horizontal.webp" alt="Affan Food & Beverage" /></Link>
          <p>Tea, coffee and fruit drink premixes. Fresh and delicious, made in Gazipur.</p>
          <div className="cl-social">
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" aria-label="WhatsApp"><Chat size={18} /></a>
            <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>
        <nav aria-label="Company">
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/mission">Mission &amp; vision</Link>
          <Link to="/quality">Licences &amp; certificates</Link>
          <Link to="/wholesale">Wholesale &amp; dealers</Link>
          <Link to="/contact#faq">FAQ</Link>
          <Link to="/contact">Contact us</Link>
        </nav>
        <nav aria-label="Products">
          <h4>Products</h4>
          {products.map((p) => <Link key={p.id} to={`/products/${p.id}`}>{p.name}</Link>)}
        </nav>
        <div>
          <h4>Get in touch</h4>
          <div className="cl-line"><Pin size={16} /><span>{COMPANY.name}<br />{company.address}</span></div>
          {company.phone && <div className="cl-line"><Phone size={16} />{company.phone}</div>}
          {company.email && <div className="cl-line"><Mail size={16} />{company.email}</div>}
          {company.hours && <div className="cl-line"><Clock size={16} />{company.hours}</div>}
        </div>
      </div>
      <div className="cl-wrap cl-foot-bot">
        <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
        <div className="cl-dev">
          <img src="/img/eloris-mark.webp" alt="" width="20" height="20" loading="lazy" />
          <span>Developed by <strong>Eloris Labs</strong></span>
          <a href="https://www.facebook.com/share/19p2Yd2HA6/" target="_blank" rel="noopener noreferrer" aria-label="Eloris Labs on Facebook"><Facebook size={15} /></a>
          <a href="https://wa.me/8801828255113" target="_blank" rel="noopener noreferrer" aria-label="Eloris Labs on WhatsApp"><Chat size={15} /></a>
          <a href="mailto:elorislabs444@gmail.com" aria-label="Email Eloris Labs"><Mail size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
