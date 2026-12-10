import { Chat, Clock, Facebook, Mail, Phone, Pin, Youtube } from './Icons.jsx';
import { COMPANY, PRODUCTS } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-cta">
          <div>
            <span className="f-cta-kicker">Affan Food &amp; Beverage</span>
            <h3>Tear a sachet, stir, enjoy.</h3>
          </div>
          <div className="f-cta-btns">
            <a className="f-btn lime" href="/#products">Our products</a>
            <a className="f-btn ghost" href="/#wholesale">Become a dealer</a>
          </div>
        </div>
      </div>
      <div className="wrap footer-top">
        <div>
          <a href="/#home" aria-label="Affan Food & Beverage, home"><img className="flogo" src="/brand/logo-horizontal-light.webp" alt="Affan Food & Beverage" /></a>
          <p>Makers of Tension Kulfi Tea, Kara Milk Tea, Fu Coffee 3 in 1 and C drink premixes. Fresh &amp; delicious, made in Gazipur.</p>
          <div className="social">
            <a href="#" aria-label="Facebook"><Facebook /></a>
            <a href="#" aria-label="WhatsApp"><Chat /></a>
            <a href="#" aria-label="YouTube"><Youtube /></a>
          </div>
        </div>
        <nav aria-label="Company">
          <h4>Company</h4>
          <a href="/#story">Our story</a>
          <a href="/#mission">Mission &amp; vision</a>
          <a href="/#wholesale">Wholesale &amp; dealers</a>
          <a href="/#faq">FAQ</a>
          <a href="/#contact">Contact us</a>
        </nav>
        <nav aria-label="Brands">
          <h4>Our brands</h4>
          {PRODUCTS.map((p) => <a key={p.id} href="/#products">{p.name}</a>)}
        </nav>
        <div>
          <h4>Get in touch</h4>
          <div className="f-line"><Pin size={16} /><span>{COMPANY.name}<br />{COMPANY.address}</span></div>
          <div className="f-line"><Phone size={16} />{COMPANY.phone}</div>
          <div className="f-line"><Mail size={16} />{COMPANY.email}</div>
          <div className="f-line"><Clock size={16} />{COMPANY.hours}</div>
        </div>
      </div>
      <div className="wrap footer-bot">
        <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
        <span className="f-credit">Tengra, Sreepur, Gazipur, Bangladesh</span>
        <div className="f-dev">
          <a className="f-dev-logo" href="https://www.facebook.com/share/19p2Yd2HA6/" target="_blank" rel="noopener noreferrer" aria-label="Eloris Labs"><img src="/img/eloris-logo.webp" alt="Eloris Labs" width="64" height="85" loading="lazy" /></a>
          <p>Developed by <strong>Eloris Labs</strong></p>
          <div className="f-dev-links">
            <a href="https://www.facebook.com/share/19p2Yd2HA6/" target="_blank" rel="noopener noreferrer" aria-label="Eloris Labs on Facebook"><Facebook size={18} /></a>
            <a href="https://wa.me/8801828255113" target="_blank" rel="noopener noreferrer" aria-label="Eloris Labs on WhatsApp"><Chat size={18} /></a>
            <a href="mailto:elorislabs444@gmail.com" aria-label="Email Eloris Labs"><Mail size={18} /></a>
          </div>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">AFFAN</div>
    </footer>
  );
}
