import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { DealerBand, MissionVisionCards, SectionHead } from '../components/Blocks.jsx';
import { ArrowRight, Coin, Cup, Label, Shield } from '../components/Icons.jsx';
import { COMPANY, PRODUCTS, SKUS, imgFor } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';

const STATS = [
  { n: '4', l: 'Brands', s: 'Tension, Kara, Fu and C' },
  { n: '5', l: 'Flavours', s: 'Kulfi tea, milk tea, coffee, orange, mango' },
  { n: String(SKUS.length), l: 'Pack options', s: 'From 10 g sachets to 1 kg packs' },
  { n: '3', l: 'Sachet sizes', s: '12 g, 14 g and 20 g' },
];
const VALUES = [
  { Icon: Shield, t: 'Quality', d: 'Careful mixing and measured portions, so every sachet tastes the same.', bg: '#FBE7E9', c: 'var(--red)' },
  { Icon: Cup, t: 'Taste', d: 'Flavours made for Bangladeshi taste: strong, milky and sweet.', bg: 'var(--orange-soft)', c: '#C26A16' },
  { Icon: Coin, t: 'Affordable', d: 'Small sachets for everyone, 1 kg packs for shops that serve hundreds.', bg: 'var(--teal-soft)', c: 'var(--teal)' },
  { Icon: Label, t: 'Trust', d: 'Clear labels with ingredients, batch number and dates on every pack.', bg: '#E8EEF4', c: 'var(--navy)' },
];

export default function About() {
  useReveal([]);
  return (
    <>
      <PageHero title="About Affan Food & Beverage" sub="Ready-to-mix tea, coffee and drink premixes from Tengra, Sreepur, Gazipur." crumbs={[['About us']]} />

      <section className="section">
        <div className="wrap split">
          <div className="reveal">
            <div className="eyebrow">Our company</div>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,38px)', marginBottom: 18 }}>A good cup should be easy. We make it easy.</h2>
            <div className="prose">
              <p>{COMPANY.name} ({COMPANY.nameBn}) manufactures, packs and markets tea, coffee and drink premixes from {COMPANY.address}. We blend milk, tea, coffee and flavour into one sachet, so anyone can make a creamy, consistent cup with just water.</p>
              <p>From home-style <b>Kara</b> milk tea to <b>Tension</b> kulfi tea, <b>Fu</b> 3-in-1 coffee and <b>C</b> fruit drinks, every product is made for real life — the morning rush, the office break and the tong stall by the road.</p>
            </div>
            <Link to="/brands" className="btn btn-navy">See our brands <ArrowRight size={16} /></Link>
          </div>
          <div className="reveal" style={{ position: 'relative', background: 'var(--cream)', borderRadius: 'var(--radius-lg)', height: 420, overflow: 'hidden' }} aria-hidden="true">
            {PRODUCTS.map((p, k) => (
              <img key={p.id} src={imgFor(p)} alt="" style={{ position: 'absolute', bottom: [-40, -14, -6, -20, -40][k], left: `${6 + k * 17.5}%`, width: '19%', transform: `rotate(${[-12, -5, 2, 8, 14][k]}deg)`, filter: 'drop-shadow(0 24px 20px rgba(0,0,0,.22))' }} />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="At a glance" title="Small sachets, a big range" center />
          <div className="grid g4">
            {STATS.map((s) => <div className="stat reveal" key={s.l}><div className="n">{s.n}</div><div className="l">{s.l}</div><div className="s">{s.s}</div></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Our values" title="Four promises in every sachet" center />
          <div className="grid g4">
            {VALUES.map(({ Icon, t, d, bg, c }) => (
              <div className="card reveal" key={t}><div className="icon-box" style={{ background: bg, color: c }}><Icon size={24} /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="What drives us" title="Mission & vision" link={['Read more', '/about/mission-vision']} />
          <MissionVisionCards />
        </div>
      </section>

      <section className="section"><div className="wrap"><DealerBand /></div></section>
    </>
  );
}
