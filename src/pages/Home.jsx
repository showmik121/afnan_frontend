import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Bouquet from '../components/Bouquet.jsx';
import { ArrowLeft, ArrowRight, Eye, Target } from '../components/Icons.jsx';
import { PRODUCTS, SKUS, imgFor } from '../data/products.js';
import useTheme from '../hooks/useTheme.js';
import useReveal from '../hooks/useReveal.js';

const SLIDE_MS = 7000;

// Slide 0 is a brand welcome slide; the rest are one product each.
const SLIDES = [{ intro: true }, ...PRODUCTS.map((p) => ({ p }))];

const STATS = [
  { n: '4', label: 'Brands', sub: 'Tension, Kara, Fu and C' },
  { n: '5', label: 'Flavours', sub: 'Kulfi tea, milk tea, coffee, orange, mango' },
  { n: String(SKUS.length), label: 'Pack options', sub: '10 g to 1 kg' },
  { n: '30s', label: 'To a perfect cup', sub: 'Just add water and stir' },
];

const WHY = [
  { n: '01', t: 'Made in Gazipur', d: 'Blended, packed and marketed by Affan Food & Beverage in Tengra, Sreepur, Gazipur.' },
  { n: '02', t: 'Just add water', d: 'Milk, tea, coffee and sugar are already in the sachet. One sachet makes one cup.' },
  { n: '03', t: 'For homes and shops', d: 'Single-cup sachets for home and office, 1 kg packs for tong stalls and restaurants.' },
];

function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);
  const slide = SLIDES[i];
  useTheme(slide.p || PRODUCTS[0]);

  const go = useCallback((n) => setI((n + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  return (
    <section
      className="hc"
      aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => { if (!e.target.closest('a,button')) startX.current = e.clientX; }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current; startX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
      }}
    >
      <div className="hc-slide" key={i} style={{ background: slide.p ? slide.p.bg : '#EEF3E6' }} aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
        {slide.intro ? (
          <>
            <div className="hc-copy">
              <div className="hc-eyebrow">Affan Food &amp; Beverage</div>
              <h1 className="hc-title">Welcome to Affan — a perfect cup, every day.</h1>
              <p className="hc-text">Tea, coffee and drink premixes made in Gazipur. Tear a sachet, add water, stir — that's it.</p>
              <div className="hc-cta">
                <Link to="/shop" className="btn btn-dark">Shop all products <ArrowRight size={16} /></Link>
                <Link to="/about" className="btn btn-ghost">Our story</Link>
              </div>
            </div>
            <div className="hc-art hc-lineup" aria-hidden="true">
              {PRODUCTS.map((p, k) => <img key={p.id} src={imgFor(p)} alt="" style={{ '--k': k }} />)}
            </div>
          </>
        ) : (
          <>
            <div className="hc-copy">
              <div className="hc-eyebrow" style={{ color: slide.p.deep }}>{slide.p.collection}</div>
              <h2 className="hc-title">{slide.p.name}</h2>
              <div className="hc-bn" style={{ color: slide.p.deep }}>{slide.p.bn}</div>
              <p className="hc-text">{slide.p.desc}</p>
              <div className="hc-cta">
                <Link to={`/product/${slide.p.id}`} className="btn btn-dark" style={{ background: slide.p.deep }}>Shop now <ArrowRight size={16} /></Link>
                <Link to={`/product/${slide.p.id}`} className="btn btn-ghost">Read more</Link>
              </div>
            </div>
            <div className="hc-art">
              <div className="hc-circle" style={{ background: slide.p.accent }} aria-hidden="true" />
              <div className="hc-bq"><Bouquet product={slide.p} /></div>
            </div>
          </>
        )}
      </div>

      <div className="hc-nav">
        <div className="hc-dots" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, k) => (
            <button key={k} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => go(k)}
              aria-label={s.intro ? 'Welcome' : s.p.name}>
              <span className="hc-dot-label">{s.intro ? 'Welcome' : s.p.brand === 'C' ? s.p.name.replace(' Drink', '') : s.p.brand}</span>
              <i>{k === i && !paused && <b style={{ animationDuration: `${SLIDE_MS}ms` }} />}</i>
            </button>
          ))}
        </div>
        <div className="hc-arrows">
          <button onClick={() => go(i - 1)} aria-label="Previous slide"><ArrowLeft size={18} /></button>
          <button onClick={() => go(i + 1)} aria-label="Next slide"><ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useReveal([]);
  return (
    <div className="home2">
      <div className="wrap hc-wrap"><HeroCarousel /></div>

      <section className="h2-sec">
        <div className="wrap h2-strategy reveal">
          <div className="h2-eyebrow">Our promise</div>
          <p className="h2-lead">One sachet. One perfect cup. We make tea and coffee that taste the same every time — at home, at the office and at the tong stall.</p>
          <Link to="/about" className="h2-link">About Affan <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="h2-sec h2-tint">
        <div className="wrap">
          <div className="h2-head reveal">
            <div><div className="h2-eyebrow">Affan at a glance</div><h2>Small sachets, big range.</h2></div>
            <Link to="/shop" className="h2-link">See all products <ArrowRight size={16} /></Link>
          </div>
          <div className="h2-stats">
            {STATS.map((s) => (
              <div className="h2-stat reveal" key={s.label}>
                <div className="n">{s.n}</div>
                <div className="l">{s.label}</div>
                <div className="s">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-sec">
        <div className="wrap">
          <div className="h2-head reveal">
            <div><div className="h2-eyebrow">Our brands</div><h2>Find your cup.</h2></div>
            <Link to="/shop" className="h2-link">Shop now <ArrowRight size={16} /></Link>
          </div>
          <div className="h2-brands">
            {PRODUCTS.map((p) => (
              <Link to={`/product/${p.id}`} className="h2-brand reveal" key={p.id}>
                <div className="img" style={{ background: p.bg }}><img src={imgFor(p)} alt={`${p.name} sachet`} loading="lazy" /></div>
                <div className="body">
                  <h3>{p.name}</h3>
                  <div className="bn">{p.bn}</div>
                  <p>{p.desc}</p>
                  <span className="h2-link">View product <ArrowRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-sec h2-tint">
        <div className="wrap">
          <div className="h2-head reveal"><div><div className="h2-eyebrow">Why Affan</div><h2>Made simple, made here.</h2></div></div>
          <div className="h2-why">
            {WHY.map((w) => (
              <div className="h2-whycard reveal" key={w.n}>
                <div className="num">{w.n}</div>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-sec">
        <div className="wrap">
          <div className="h2-dealer reveal">
            <div className="copy">
              <div className="h2-eyebrow" style={{ color: '#9CCB7A' }}>Wholesale &amp; dealers</div>
              <h2>Sell Affan in your shop.</h2>
              <p>Kara Milk Tea and Fu Coffee come in 1 kg packs — the same taste as the sachet, made for tea stalls, offices and restaurants. Dealer prices on request.</p>
              <div className="hc-cta">
                <Link to="/contact" className="btn" style={{ background: '#9CCB7A', color: '#141A15' }}>Become a dealer <ArrowRight size={16} /></Link>
                <Link to="/shop/bulk" className="btn btn-ghost" style={{ color: '#fff' }}>See 1 kg packs</Link>
              </div>
            </div>
            <div className="art" aria-hidden="true">
              <img className="a" src="/img/kara-1kg.webp" alt="" />
              <img className="b" src="/img/fu-1kg.webp" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="h2-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="h2-head reveal"><div><div className="h2-eyebrow">Why we brew</div><h2>Mission &amp; vision</h2></div></div>
          <MissionVision />
        </div>
      </section>
    </div>
  );
}

export function MissionVision({ dark = false }) {
  return (
    <div className="mv">
      <div className="mv-card reveal" style={{ background: '#1E5B2A', color: '#fff' }}>
        <h3><Target size={22} />Our mission</h3>
        <div>
          <p className="big">To bring a rich, consistent and affordable cup of tea and coffee to every home, office and tong stall in Bangladesh.</p>
          <p className="bn">বাংলাদেশের প্রতিটি ঘর, অফিস আর চায়ের দোকানে সাশ্রয়ী দামে প্রতিবার একই স্বাদের চা ও কফি পৌঁছে দেওয়া।</p>
        </div>
      </div>
      <div className="mv-card reveal" style={dark ? { background: '#141A15', color: '#fff' } : { background: '#F3D9D3' }}>
        <h3 style={dark ? undefined : { color: '#8E1520' }}><Eye size={22} />Our vision</h3>
        <div>
          <p className="big">To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
          <p className="bn">মান, স্বাদ আর বিশ্বাসে বাংলাদেশের সবচেয়ে প্রিয় প্রিমিক্স ব্র্যান্ড হয়ে ওঠা।</p>
        </div>
      </div>
    </div>
  );
}
