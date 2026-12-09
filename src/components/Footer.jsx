import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { ArrowRight, Card, Chat, Clock, Facebook, Mail, Phone, Pin, Shield, Truck, Youtube } from './Icons.jsx';
import { COMPANY, PRODUCTS } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-cta">
          <div>
            <h2>Sell Affan premixes in your shop</h2>
            <p>Dealer prices on sachets and 1 kg packs for shops, tong stalls, offices and distributors.</p>
          </div>
          <Link to="/contact" className="btn" style={{ background: '#9CCB7A', color: '#141A15' }}>
            Become a dealer <ArrowRight size={16} />
          </Link>
        </div>

        <div className="ftr-grid">
          <div className="ftr-brand">
            <Logo dark />
            <p>Makers of Tension, Kara, Fu and C tea, coffee and drink premixes.</p>
            <address>
              <span className="ftr-ic"><Pin /></span>
              <span>
                <b>{COMPANY.name}</b><br />{COMPANY.address}<br />
                <span className="bn">{COMPANY.nameBn}, {COMPANY.addressBn}</span>
              </span>
            </address>
          </div>
          <nav aria-label="Products">
            <h4>Products</h4>
            {PRODUCTS.map((p) => <Link key={p.id} to={`/product/${p.id}`}>{p.name}</Link>)}
            <Link to="/shop/bulk">1 kg wholesale packs</Link>
          </nav>
          <nav aria-label="Company">
            <h4>Company</h4>
            <Link to="/about">About us</Link>
            <Link to="/about#mission">Mission &amp; vision</Link>
            <Link to="/contact">Wholesale &amp; dealers</Link>
            <Link to="/contact">Contact us</Link>
          </nav>
          <nav aria-label="Customer care">
            <h4>Customer care</h4>
            <Link to="/shop">How to order</Link>
            <Link to="/checkout">Delivery areas &amp; charges</Link>
            <Link to="/checkout">Payment methods</Link>
            <Link to="/contact">Order support</Link>
          </nav>
          <div>
            <h4>Contact</h4>
            <span className="ftr-line"><Phone size={16} />{COMPANY.phone}</span>
            <span className="ftr-line"><Mail size={16} />{COMPANY.email}</span>
            <span className="ftr-line"><Clock size={16} />{COMPANY.hours}</span>
            <div className="social">
              <a href="#" aria-label="Facebook"><Facebook /></a>
              <a href="#" aria-label="WhatsApp"><Chat /></a>
              <a href="#" aria-label="YouTube"><Youtube /></a>
            </div>
          </div>
        </div>

        <div className="ftr-trust">
          <span><Shield />Batch no., MFG &amp; EXP dates and MRP printed on every pack</span>
          <span><Truck />Delivery all over Bangladesh</span>
          <span><Card />Cash on delivery, bKash &amp; Nagad</span>
        </div>
        <div className="ftr-bot">
          <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved. Made in Bangladesh.</span>
          <div className="pay">
            <span style={{ background: '#2B312C' }}>Cash on delivery</span>
            <span style={{ background: '#D12053' }}>bKash</span>
            <span style={{ background: '#E8541E' }}>Nagad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
