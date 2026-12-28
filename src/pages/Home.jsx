import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { COMPANY, PRODUCTS, CATEGORY_LABEL } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';
import { HowTo, STATS, CARDS } from './sections.jsx';

const LINES = [
  ['tea', 'Milk tea and kulfi tea'],
  ['coffee', '3 in 1 coffee'],
  ['drink', 'Orange and mango drinks'],
];
const lineImg = (c) => (PRODUCTS.find((p) => p.cat === c) || PRODUCTS[0]).scene;

function Hero() {
  return (
    <section className="cl-hero" id="home">
      <div className="cl-wrap cl-hero-in">
        <div className="cl-hero-copy">
          <span className="cl-kicker">Affan Food &amp; Beverage</span>
          <h1>Fresh tea, coffee and drinks. One sachet, one cup.</h1>
          <p>Tear, pour, stir. A creamy, consistent cup in 30 seconds, with just water.</p>
          <div className="cl-row">
            <Link to="/products" className="cl-btn">Discover products</Link>
            <Link to="/wholesale" className="cl-btn ghost">Become a dealer</Link>
          </div>
        </div>
        <div className="cl-hero-art">
          <img src="/img/hero-packs.webp" alt="Kara milk tea, Tension kulfi tea, Fu coffee 3 in 1 and C orange drink sachets" width="755" height="769" />
        </div>
      </div>
    </section>
  );
}

const PERKS = [['30 sec', 'Ready in half a minute'], ['Just water', 'No kettle, no strainer'], ['5 premixes', 'Tea, coffee and drinks'], ['Made in Gazipur', 'Fresh from our factory']];

function Perks() {
  return (
    <section className="cl-perks" aria-label="Why Affan">
      <ul className="cl-wrap">
        {PERKS.map(([b, t]) => <li key={b}><b>{b}</b><span>{t}</span></li>)}
      </ul>
    </section>
  );
}

function Lines() {
  return (
    <section className="cl-sec tight" id="lines">
      <div className="cl-wrap">
        <div className="cl-lines">
          {LINES.map(([c, d]) => (
            <Link key={c} to="/products" className="cl-line-t" data-c={c}>
              <span className="cl-line-img"><img src={lineImg(c)} alt="" loading="lazy" /></span>
              <span className="cl-line-tx"><b>{CATEGORY_LABEL[c]}</b><small>{d}</small><i>Discover <ArrowRight size={14} /></i></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="cl-sec" id="products">
      <div className="cl-wrap">
        <header className="cl-head">
          <h2 className="cl-h2">Our products</h2>
          <p>Five premixes. Pick one to see what is inside and how to make it.</p>
        </header>
        <div className="cl-grid five">
          {PRODUCTS.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <div className="cl-center"><Link to="/products" className="cl-btn ghost">View all products</Link></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="cl-sec" id="about">
      <div className="cl-wrap cl-split">
        <img className="cl-photo" src="/img/couple.webp" alt="A couple relaxing at home on the sofa with cups of tea and coffee made from Affan premix sachets" width="1344" height="756" loading="lazy" />
        <div>
          <span className="cl-kicker">Who we are</span>
          <h2 className="cl-h2 left">A good cup should be easy.</h2>
          <p className="cl-lead"><strong>{COMPANY.name}</strong> manufactures, packs and markets tea, coffee and drink premixes from Tengra, Sreepur, Gazipur. One sachet blends milk, tea, coffee and flavour, so anyone can make a creamy, consistent cup with just water.</p>
          <ul className="cl-stats">
            {STATS.map((s) => <li key={s.l}><b>{s.n}</b><span>{s.l}</span></li>)}
          </ul>
          <Link to="/about" className="cl-link">More about us <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="cl-sec tight" id="trust">
      <div className="cl-wrap cl-trust">
        <h2>Licensed. Certified.</h2>
        <ul>{['Trade Licence', 'Company TIN', 'VAT (BIN)', 'BSTI Certification'].map((t) => <li key={t}>{t}</li>)}</ul>
        <Link to="/quality" className="cl-link">See certificates <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

function Wholesale() {
  return (
    <section className="cl-sec" id="wholesale">
      <div className="cl-wrap cl-two">
        <article className="cl-panel">
          <span className="cl-kicker">For you</span>
          <h2>At home or in the office</h2>
          <p>Single-cup sachets of 10 to 20 g. Tear, pour, stir and your cup is ready.</p>
          <Link to="/products" className="cl-btn">Discover products</Link>
        </article>
        <article className="cl-panel dark">
          <span className="cl-kicker">For your shop</span>
          <h2>Sell Affan in your shop or stall</h2>
          <p>Dealer prices on sachets and on Kara and Fu 1 kg packs.</p>
          <Link to="/wholesale" className="cl-btn light">Become a dealer</Link>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="cl-sec alt" id="contact">
      <div className="cl-wrap">
        <header className="cl-head">
          <h2 className="cl-h2">Let&apos;s talk</h2>
          <p>Questions about our products, a dealership or an order? We are happy to help.</p>
        </header>
        <div className="cl-contact">
          {CARDS.map(({ Icon, t, lines }) => (
            <div key={t}><span><Icon size={20} /></span><div><h4>{t}</h4>{lines.map((l) => <p key={l}>{l}</p>)}</div></div>
          ))}
        </div>
        <div className="cl-center"><Link to="/contact" className="cl-btn">Contact us and FAQ</Link></div>
      </div>
    </section>
  );
}

export default function Home() {
  useReveal([]);
  return (
    <>
      <Hero />
      <Perks />
      <Lines />
      <Products />
      <HowTo />
      <About />
      <Trust />
      <Wholesale />
      <Contact />
    </>
  );
}
