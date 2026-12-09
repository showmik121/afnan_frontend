import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Bouquet from '../components/Bouquet.jsx';
import { BrandGrid, DealerBand, MissionVisionCards, SectionHead } from '../components/Blocks.jsx';
import { ArrowLeft, ArrowRight, Box, Card, Check, Cup, Leaf, Plus, Shield, Truck } from '../components/Icons.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';

const SLIDE_MS = 7000;
const SLIDES = [{ intro: true }, ...PRODUCTS.map((p) => ({ p }))];

const TRUST = [
  { Icon: Truck, t: 'Delivery all over Bangladesh', s: 'Inside & outside Dhaka', bg: 'var(--teal-soft)', c: 'var(--teal)' },
  { Icon: Card, t: 'Cash on delivery', s: 'bKash & Nagad too', bg: 'var(--orange-soft)', c: '#C26A16' },
  { Icon: Shield, t: 'Batch & dates printed', s: 'On every single pack', bg: '#FBE7E9', c: 'var(--red)' },
  { Icon: Box, t: 'Wholesale 1 kg packs', s: 'For shops & tea stalls', bg: '#E8EEF4', c: 'var(--navy)' },
];

const WHY = [
  { Icon: Cup, t: 'Ready in 30 seconds', d: 'Milk, tea or coffee and sugar are already in the sachet. Add water, stir and enjoy.', bg: 'var(--orange-soft)', c: '#C26A16' },
  { Icon: Leaf, t: 'Made for Bangladeshi taste', d: 'Strong, milky and sweet — from home-style Kara milk tea to Tension kulfi tea.', bg: 'var(--teal-soft)', c: 'var(--teal)' },
  { Icon: Shield, t: 'Clear, honest labels', d: 'Ingredients in English and Bangla, plus batch number, dates and MRP on every pack.', bg: '#FBE7E9', c: 'var(--red)' },
];

const FAQ_TEASER = [
  ['How much water do I add?', 'For tea and coffee: 80 ml for a 12 g sachet, 90 ml for 14 g and 150 ml for 20 g. For C drinks: one 10 g sachet with 200 ml of hot water.'],
  ['Do you deliver outside Dhaka?', 'Yes. We deliver to every district. Inside Dhaka usually takes 1–2 days, outside Dhaka 2–4 days.'],
  ['How can I pay?', 'Cash on delivery, bKash or Nagad. We call to confirm every order before shipping.'],
];

function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);
  const s = SLIDES[i];
  const theme = s.p ? { '--bg': s.p.bg, '--deep': s.p.deep } : { '--bg': '#FDF0E1', '--deep': 'var(--red)' };

  const go = useCallback((n) => setI((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  return (
    <section
      className="hero" style={theme} aria-roledescription="carousel" aria-label="Featured products"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => { if (!e.target.closest('a,button')) startX.current = e.clientX; }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current; startX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
      }}
    >
      <div className="wrap hero-slide" key={i} aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
        <div className="hero-copy">
          {s.intro ? (
            <>
              <span className="hero-tag">Fresh &amp; delicious · Made in Gazipur</span>
              <h1>A perfect cup of tea &amp; coffee, every day.</h1>
              <div className="hero-bn">প্রতিদিন এক কাপ ভালো চা ও কফি</div>
              <p className="lead">Tension, Kara, Fu and C premixes from Affan Food &amp; Beverage. Tear a sachet, add water, stir — that's it.</p>
              <div className="cta-row">
                <Link to="/shop" className="btn btn-primary">Shop now <ArrowRight size={16} /></Link>
                <Link to="/brands" className="btn btn-outline">Explore our brands</Link>
              </div>
            </>
          ) : (
            <>
              <span className="hero-tag">{s.p.collection}</span>
              <h2 className="h1">{s.p.name}</h2>
              <div className="hero-bn">{s.p.bn}</div>
              <p className="lead">{s.p.desc}</p>
              <div className="cta-row">
                <Link to={`/product/${s.p.id}`} className="btn btn-primary">Buy now <ArrowRight size={16} /></Link>
                <Link to={`/product/${s.p.id}`} className="btn btn-outline">Learn more</Link>
              </div>
            </>
          )}
        </div>
        <div className="hero-art">
          {s.intro
            ? <div className="hero-lineup" aria-hidden="true">{PRODUCTS.map((p) => <img key={p.id} src={imgFor(p)} alt="" />)}</div>
            : <div className="bqw"><Bouquet product={s.p} /></div>}
        </div>
      </div>
      <div className="hero-ctrl">
        <div className="wrap">
          <div className="dots" role="tablist" aria-label="Choose slide">
            {SLIDES.map((x, k) => (
              <button key={k} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => go(k)} aria-label={x.intro ? 'Welcome' : x.p.name} />
            ))}
          </div>
          <div className="arrows">
            <button onClick={() => go(i - 1)} aria-label="Previous slide"><ArrowLeft size={18} /></button>
            <button onClick={() => go(i + 1)} aria-label="Next slide"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useReveal([]);
  return (
    <>
      <HeroCarousel />

      <section className="trust" aria-label="Why shop with us">
        <div className="wrap">
          {TRUST.map(({ Icon, t, s, bg, c }) => (
            <div className="trust-item" key={t}>
              <span className="ic" style={{ background: bg, color: c }}><Icon size={22} /></span>
              <span><b>{t}</b><span>{s}</span></span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="reveal" style={{ display: 'grid', placeItems: 'center', background: 'var(--cream)', borderRadius: 'var(--radius-lg)', padding: '40px 24px' }}>
            <img src="/brand/logo-full.webp" alt="Affan Food & Beverage logo" style={{ width: 'min(360px,100%)' }} />
          </div>
          <div className="reveal">
            <div className="eyebrow">About Affan</div>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,40px)', marginBottom: 18 }}>Tea and coffee premixes, made simple.</h2>
            <div className="prose">
              <p>Affan Food &amp; Beverage makes ready-to-mix tea, coffee and drink premixes in Tengra, Sreepur, Gazipur. Milk, tea, coffee and sugar go into one sachet, so anyone can make a creamy, consistent cup with just water.</p>
            </div>
            <ul className="checks" style={{ marginBottom: 28 }}>
              <li><Check size={18} />Four brands: Tension, Kara, Fu and C</li>
              <li><Check size={18} />12 g, 14 g and 20 g sachets, plus 1 kg packs</li>
              <li><Check size={18} />Manufactured, packed and marketed in Bangladesh</li>
            </ul>
            <Link to="/about" className="btn btn-navy">More about us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="Our brands" title="Find your favourite cup" sub="Five premixes for every taste — from kulfi tea to orange drink." link={['View all brands', '/brands']} />
          <BrandGrid />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Why choose Affan" title="Made simple, made here" center />
          <div className="grid g3">
            {WHY.map(({ Icon, t, d, bg, c }) => (
              <div className="card reveal" key={t}>
                <div className="icon-box" style={{ background: bg, color: c }}><Icon size={24} /></div>
                <h3>{t}</h3><p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <SectionHead eyebrow="How to make" title="Your cup in three easy steps" center />
          <div className="grid g3">
            <div className="card reveal"><div className="step-n">1</div><h3>Tear &amp; pour</h3><p>Open one sachet and empty it into a cup.</p></div>
            <div className="card reveal"><div className="step-n">2</div><h3>Add water</h3><p>80 ml for 12 g · 90 ml for 14 g · 150 ml for 20 g. C drinks: 200 ml hot water.</p></div>
            <div className="card reveal"><div className="step-n">3</div><h3>Stir &amp; enjoy</h3><p>Stir well — creamy, consistent taste in every cup.</p></div>
          </div>
        </div>
      </section>

      <section className="section"><div className="wrap"><DealerBand /></div></section>

      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="What drives us" title="Our mission & vision" link={['Read more', '/about/mission-vision']} />
          <MissionVisionCards />
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <SectionHead eyebrow="FAQ" title="Questions customers ask" center />
          <div className="faq">
            {FAQ_TEASER.map(([q, a]) => (
              <details key={q} className="reveal"><summary>{q}<Plus size={18} /></summary><p>{a}</p></details>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 20 }}><Link to="/faq" className="link-arrow">See all questions <ArrowRight size={16} /></Link></div>
        </div>
      </section>
    </>
  );
}
