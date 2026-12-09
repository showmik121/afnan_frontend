import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Bouquet from '../components/Bouquet.jsx';
import Decor from '../components/Decor.jsx';
import { ArrowLeft, ArrowRight, ArrowUpRight, Eye, Target } from '../components/Icons.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';
import useTheme from '../hooks/useTheme.js';
import useReveal from '../hooks/useReveal.js';

const SLIDE_MS = 6500;
const MARQUEE = ['Kulfi Tea', 'Milk Tea', 'Coffee 3 in 1', 'Orange', 'Mango', '১০০০ গ্রাম প্যাক', 'Just add water'];

function Hero() {
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(1);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const startX = useRef(null);
  const raf = useRef(0);
  const p = PRODUCTS[cur];
  useTheme(p);

  const go = useCallback((i, d = 1) => {
    setDir(d);
    setCur((i + PRODUCTS.length) % PRODUCTS.length);
  }, []);
  const next = () => go(cur + 1, 1);
  const prev = () => go(cur - 1, -1);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input,textarea,select')) return;
      if (e.key === 'ArrowRight') go(cur + 1, 1);
      if (e.key === 'ArrowLeft') go(cur - 1, -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cur, go]);

  const onMove = (e) => {
    if (matchMedia('(pointer:coarse)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => setMouse({ x, y }));
  };

  return (
    <div
      className="hero"
      onPointerMove={onMove}
      onPointerDown={(e) => { if (!e.target.closest('a,button')) startX.current = e.clientX; }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current; startX.current = null;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
      }}
    >
      <div className="hero-word" aria-hidden="true" key={`w${cur}`}>
        {[...p.word].map((ch, k) => (
          <span key={k} className="ltr" style={{ animationDelay: `${k * 45}ms`, '--from': `${dir * 110}%` }}>{ch}</span>
        ))}
      </div>

      <Decor set={p.decor} mouse={mouse} />

      <div className="hero-stage">
        <div className="pack-float" style={{ translate: `${mouse.x * -14}px ${mouse.y * -10}px` }}>
          <Bouquet product={p} />
        </div>
        <div className="pack-shadow" />
      </div>

      <div className="hero-info" key={`i${cur}`}>
        <div className="eyebrow rise" style={{ color: 'var(--deep)' }}>{p.collection}</div>
        <h1 className="rise" style={{ animationDelay: '60ms' }}>{p.name}</h1>
        <div className="bn-name rise" style={{ animationDelay: '120ms' }}>{p.bn}</div>
        <p className="rise" style={{ animationDelay: '180ms' }}>{p.desc}</p>
        <div className="chips rise" style={{ animationDelay: '240ms' }}>
          {p.chips.map((c) => <span className="chip" key={c}>{c}</span>)}
          <span className="chip">{p.sizes.map((s) => (s.bulk ? '1 kg' : `${s.g} g`)).join(' · ')}</span>
        </div>
        <div className="rise" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', animationDelay: '300ms' }}>
          <Link className="btn btn-accent" to={`/product/${p.id}`}>Order now <ArrowRight size={16} /></Link>
          <Link className="btn btn-ghost" to="/shop">All products</Link>
        </div>
      </div>

      <div className="rail" aria-label="Choose product">
        {PRODUCTS.map((x, i) => (
          <button key={x.id} className={i === cur ? 'on' : ''} onClick={() => go(i, i > cur ? 1 : -1)} aria-label={`Show ${x.name}`}>
            <img src={imgFor(x)} alt="" />
          </button>
        ))}
      </div>

      <div className="hero-ctrl">
        <div className="counter">{String(cur + 1).padStart(2, '0')}<small> / {String(PRODUCTS.length).padStart(2, '0')}</small></div>
        <div className="progress"><i key={`p${cur}`} style={{ animationDuration: `${SLIDE_MS}ms` }} onAnimationEnd={next} /></div>
        <div className="arrows">
          <button onClick={prev} aria-label="Previous product"><ArrowLeft size={20} /></button>
          <button onClick={next} aria-label="Next product"><ArrowRight size={20} /></button>
        </div>
        <div className="hint">Drag, swipe or use ← → to explore</div>
      </div>
    </div>
  );
}

function Tile({ p, cls, children }) {
  return (
    <Link to={`/product/${p.id}`} className={`tile ${cls} reveal`} style={{ background: p.bg, color: p.deep }}>
      <div className="tile-top">
        <div><h3>{p.name}</h3><div className="bn">{p.bn}</div></div>
        <span className="go" aria-hidden="true"><ArrowUpRight /></span>
      </div>
      <div className="bigw" aria-hidden="true">{p.word}</div>
      {children}
      <img className="tile-pack" src={imgFor(p)} alt={`${p.name} sachet`} loading="lazy" />
    </Link>
  );
}

export default function Home() {
  useReveal([]);
  return (
    <>
      <Hero />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => <span key={n}>{MARQUEE.map((t) => <span key={t}>{t}<b /></span>)}</span>)}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <div><div className="eyebrow">The range</div><h2>Five cups. One tear. Just add water.</h2></div>
            <Link to="/shop" className="link-u">Shop all 13 products →</Link>
          </div>
          <div className="bento">
            <Tile p={PRODUCTS[0]} cls="t1" />
            <Tile p={PRODUCTS[1]} cls="t2"><img className="tile-pack b" src="/img/kara-1kg.webp" alt="Kara 1 kg pack" loading="lazy" /></Tile>
            <Tile p={PRODUCTS[2]} cls="t3" />
            <Tile p={PRODUCTS[3]} cls="t4" />
            <Tile p={PRODUCTS[4]} cls="t5" />
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head reveal"><div><div className="eyebrow">How it works</div><h2>Ready in 30 seconds.</h2></div></div>
          <div className="steps">
            <div className="step reveal"><div className="n" style={{ color: '#2E8B3A' }}>01</div><h3>Tear &amp; pour</h3><p>Open one sachet and empty it into your favourite cup.</p></div>
            <div className="step reveal"><div className="n" style={{ color: '#C3242F' }}>02</div><h3>Add water</h3><p>Use the right amount for your sachet size.</p>
              <div className="ml"><div><i style={{ height: 42 }} />12 g · 80 ml</div><div><i style={{ height: 48 }} />14 g · 90 ml</div><div><i style={{ height: 76 }} />20 g · 150 ml</div></div>
            </div>
            <div className="step reveal"><div className="n" style={{ color: '#E07A10' }}>03</div><h3>Stir &amp; sip</h3><p>Stir well. Creamy, consistent taste in every cup, every time.</p></div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="bulk reveal">
            <div className="kg" aria-hidden="true">1KG</div>
            <div className="bulk-copy">
              <div className="eyebrow" style={{ color: '#9CCB7A' }}>For shops &amp; tong stalls</div>
              <h2>Serve hundreds of cups from one pack.</h2>
              <p>Kara Milk Tea and Fu Coffee come in 1 kg packs. Same taste as the sachet, made for tea stalls, offices and restaurants.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn" style={{ background: '#9CCB7A', color: '#141A15' }}>Get dealer price</Link>
                <Link to="/shop/bulk" className="btn btn-ghost" style={{ color: '#fff' }}>See 1 kg packs</Link>
              </div>
            </div>
            <div className="bulk-art" aria-hidden="true">
              <div className="ring" /><div className="ring s" />
              <img className="a" src="/img/kara-1kg.webp" alt="" />
              <img className="b" src="/img/fu-1kg.webp" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head reveal"><div><div className="eyebrow">Why we brew</div><h2>Our mission &amp; vision</h2></div><Link to="/about" className="link-u">Read our story →</Link></div>
          <MissionVision />
        </div>
      </section>
    </>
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
