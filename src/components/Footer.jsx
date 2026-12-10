import { Link } from 'react-router-dom';
import { Chat, Clock, Facebook, Mail, Phone, Pin, Youtube } from './Icons.jsx';
import { COMPANY, PRODUCTS } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-cta">
          <div>
            <span className="f-cta-kicker">আফফান ফুড এন্ড বেভারেজ</span>
            <h3>Tear a sachet, stir, enjoy.</h3>
          </div>
          <div className="f-cta-btns">
            <Link className="f-btn lime" to="/shop">Order now</Link>
            <Link className="f-btn ghost" to="/wholesale">Become a dealer</Link>
          </div>
        </div>
      </div>
      <div className="wrap footer-top">
        <div>
          <Link to="/" aria-label="Affan Food & Beverage, home"><img className="flogo" src="/brand/logo-horizontal.webp" alt="Affan Food & Beverage" /></Link>
          <p>Makers of Tension Kulfi Tea, Kara Milk Tea, Fu Coffee 3 in 1 and C drink premixes. Fresh &amp; delicious, made in Gazipur.</p>
          <div className="social">
            <a href="#" aria-label="Facebook"><Facebook /></a>
            <a href="#" aria-label="WhatsApp"><Chat /></a>
            <a href="#" aria-label="YouTube"><Youtube /></a>
          </div>
        </div>
        <nav aria-label="Company">
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/about/mission-vision">Mission &amp; vision</Link>
          <Link to="/about/quality">Quality &amp; safety</Link>
          <Link to="/wholesale">Wholesale &amp; dealers</Link>
          <Link to="/contact">Contact us</Link>
        </nav>
        <nav aria-label="Brands">
          <h4>Our brands</h4>
          {PRODUCTS.map((p) => <Link key={p.id} to={`/product/${p.id}`}>{p.name}</Link>)}
        </nav>
        <nav aria-label="Help">
          <h4>Help</h4>
          <Link to="/shop">Shop online</Link>
          <Link to="/cart">My cart</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/faq#delivery">Delivery &amp; charges</Link>
          <Link to="/faq#payment">Payment methods</Link>
        </nav>
        <div>
          <h4>Get in touch</h4>
          <div className="f-line"><Pin size={16} /><span>{COMPANY.name}<br />{COMPANY.address}<br /><span className="bn">{COMPANY.addressBn}</span></span></div>
          <div className="f-line"><Phone size={16} />{COMPANY.phone}</div>
          <div className="f-line"><Mail size={16} />{COMPANY.email}</div>
          <div className="f-line"><Clock size={16} />{COMPANY.hours}</div>
        </div>
      </div>
      <div className="wrap footer-bot">
        <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
        <div className="pay" aria-label="Payment methods">
          <span style={{ background: '#1B2430' }}>Cash on delivery</span>
          <span style={{ background: '#D12053' }}>bKash</span>
          <span style={{ background: '#E8541E' }}>Nagad</span>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">AFFAN</div>
    </footer>
  );
}
