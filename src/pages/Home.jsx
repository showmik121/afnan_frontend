import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Target } from '../components/Icons.jsx';
import { COMPANY, PRODUCTS, imgFor } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';
import { Sec, HowTo, STATS, BENEFITS, DSTEPS, CARDS } from './sections.jsx';

/* ---------------- Hero ---------------- */
// Big-headline hero: packs overlap the headline, garnish scattered around them.
// [image, x %, y %, width cqw, rotation]
const GARNISH = [
  ['leaf-a', 8, 30, 9, -25], ['leaf-b', 22, 6, 11, 15], ['leaf-c', 14, 80, 12, 170],
  ['mint', 28, 90, 13, -12], ['leaf-d', 70, 92, 10, 35],
  ['bean-3a', 60, 6, 7, 10], ['bean-2', 80, 34, 6, -40], ['bean-1', 54, 70, 4, 20], ['bean-3b', 76, 86, 6, 160],
  ['orange-a', 90, 46, 18, 0], ['orange-b', 86, 90, 13, 0], ['leaf-e', 95, 78, 10, 200],
];
function Hero() {
  return (
    <section className="zs" id="home">
      <div className="zs-in">
        <h1 className="zs-h1">Fresh Tea</h1>
        <p className="zs-sub">Tea, coffee and fruit drinks in a sachet. Tear, pour, stir — a better cup every day.</p>
        <Link to="/products" className="zs-shop">Shop now</Link>
        <div className="zs-stage">
          {GARNISH.map(([f, x, y, w, r], i) => (
            <img key={i} className="zs-g" src={`/img/g-${f}.webp`} alt="" aria-hidden="true"
              style={{ left: `${x}%`, top: `${y}%`, width: `${w}cqw`, rotate: `${r}deg` }} />
          ))}
          <img className="zs-group" src="/img/hero-packs.webp" alt="Kara milk tea, Tension kulfi tea, Fu coffee 3 in 1 and C orange drink sachets" width="755" height="769" />
        </div>
      </div>
      <div className="zs-scallop" aria-hidden="true" />
    </section>
  );
}


const More = ({ to, children }) => <Link to={to} className="more">{children} <ArrowRight size={16} /></Link>;

/* ---------------- Overview teasers: full details live on their own pages ---------------- */
function AboutTeaser() {
  return (
    <Sec id="about" no="01" label="About us" title="A good cup should be easy. We make it easy.">
      <div className="st">
        <figure className="st-visual">
          <img className="st-img" src="/img/story-tea.webp" alt="A cup of creamy milk tea with tea leaves, cardamom, coffee beans and orange" loading="lazy" />
          <span className="st-badge">Made in Gazipur</span>
        </figure>
        <div className="st-copy">
          <p className="lead">{COMPANY.name} manufactures, packs and markets tea, coffee and drink premixes from Tengra, Sreepur, Gazipur.</p>
          <p>One sachet blends milk, tea, coffee and flavour, so anyone can make a creamy, consistent cup with just water.</p>
          <div className="st-stats">
            {STATS.map((s) => <div key={s.l}><b>{s.n}</b><span>{s.l}</span></div>)}
          </div>
          <More to="/about">More about us</More>
        </div>
      </div>
    </Sec>
  );
}

function ProductsTeaser() {
  return (
    <Sec id="products" no="02" label="Our products" tone="white" title="Five premixes, one easy cup." sub="Tea, coffee and fruit drinks in a sachet. Pick one to see what is inside.">
      <ul className="pt">
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            <Link to={`/products?p=${p.id}`} className="pt-c" style={{ '--bg': p.bg, '--deep': p.deep }}>
              <img src={imgFor(p)} alt="" loading="lazy" />
              <b>{p.name}</b>
              <small>{p.type}</small>
            </Link>
          </li>
        ))}
      </ul>
      <div className="more-row"><More to="/products">View all products</More></div>
    </Sec>
  );
}

function MissionTeaser() {
  return (
    <Sec id="mission" no="03" label="Mission & vision" tone="forest" title="What drives us" sub="Where we are going, and the promises we keep on the way.">
      <div className="mv">
        <article className="mv-c">
          <span className="mv-ico"><Target size={22} /></span>
          <h3>Our mission</h3>
          <p>To bring a rich, consistent and affordable cup of tea and coffee to every home, office and tong stall in Bangladesh.</p>
        </article>
        <article className="mv-c alt">
          <span className="mv-ico"><Eye size={22} /></span>
          <h3>Our vision</h3>
          <p>To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
        </article>
      </div>
      <div className="more-row"><More to="/mission">Mission, vision and values</More></div>
    </Sec>
  );
}

function WholesaleTeaser() {
  return (
    <Sec id="wholesale" no="05" label="Wholesale & dealers" tone="paper" title="Sell Affan in your shop, stall or office" sub="Dealer prices on sachets and on Kara and Fu 1 kg packs.">
      <div className="ws">
        <div className="ws-left">
          <figure className="st-visual ws-visual">
            <img className="ws-photo" src="/img/wholesale-1kg.webp" alt="Kara Milk Tea and Fu Coffee 1 kg packs" width="804" height="760" loading="lazy" />
          </figure>
        </div>
        <div className="ws-right">
          <ol className="ds">
            {DSTEPS.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><h4>{t}</h4><p>{d}</p></div></li>)}
          </ol>
          <More to="/wholesale">Become a dealer</More>
        </div>
      </div>
    </Sec>
  );
}

function ContactTeaser() {
  return (
    <Sec id="contact" no="06" label="Contact" tone="sage" title="Let's talk" sub="Questions about our products, a dealership or an order? We're happy to help.">
      <div className="ct-cards ct-row">
        {CARDS.map(({ Icon, t, lines }) => (
          <div key={t}><span><Icon size={22} /></span><div><h4>{t}</h4>{lines.map((l) => <p key={l}>{l}</p>)}</div></div>
        ))}
      </div>
      <div className="more-row"><More to="/contact">Contact us and FAQ</More></div>
    </Sec>
  );
}

export default function Home() {
  useReveal([]);
  return (
    <>
      <Hero />
      <AboutTeaser />
      <ProductsTeaser />
      <MissionTeaser />
      <HowTo />
      <WholesaleTeaser />
      <ContactTeaser />
    </>
  );
}
