import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { DealerBand, MissionVisionCards } from '../components/Blocks.jsx';
import { ArrowRight, ArrowUpRight, Cup, Label, Pin, Shield } from '../components/Icons.jsx';
import { PRODUCTS, imgFor, skuOf } from '../data/products.js';

// Pack cluster in the hero: [product id, height px, x offset from centre px, rotation deg, z]
const CLUSTER = [
  ['c-orange', 400, -190, -12, 1],
  ['kara', 440, -100, -6, 2],
  ['tension', 490, 0, 0, 5],
  ['fu', 440, 100, 6, 3],
  ['c-mango', 400, 190, 12, 1],
];
const STICK = 300 / 1159; // sachet image width / height

const LEAF = (c) => (<svg viewBox="0 0 60 90"><path d="M30 2C6 26 4 60 30 88 56 60 54 26 30 2z" fill={c} /><path d="M30 10v74" stroke="rgba(255,255,255,.5)" strokeWidth="2" /></svg>);
const BEAN = (<svg viewBox="0 0 60 80"><ellipse cx="30" cy="40" rx="26" ry="36" fill="#5B2E1A" /><path d="M30 6c-12 16 12 52 0 68" stroke="rgba(0,0,0,.4)" strokeWidth="4" fill="none" /></svg>);
const SLICE = (<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#F7A21B" /><circle cx="50" cy="50" r="40" fill="#FFC765" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M50 50 L${50 + 36 * Math.cos(((a - 22) * Math.PI) / 180)} ${50 + 36 * Math.sin(((a - 22) * Math.PI) / 180)} A36 36 0 0 1 ${50 + 36 * Math.cos(((a + 22) * Math.PI) / 180)} ${50 + 36 * Math.sin(((a + 22) * Math.PI) / 180)}z`} fill="#FFB238" stroke="#FFF1D0" strokeWidth="2" />)}</svg>);
const FLOATS = [
  { el: LEAF('#3E9A46'), w: 70, l: '14%', t: '18%', r: -30, d: '0s' },
  { el: SLICE, w: 90, l: '76%', t: '14%', r: 0, d: '.8s' },
  { el: BEAN, w: 42, l: '30%', t: '62%', r: 30, d: '1.6s' },
  { el: LEAF('#5DB55F'), w: 52, l: '66%', t: '60%', r: 40, d: '.4s' },
  { el: BEAN, w: 30, l: '84%', t: '46%', r: -20, d: '1.2s' },
];

const BEST = ['tension-14', 'kara-14', 'fu-20', 'c-orange-10', 'c-mango-10', 'tension-20', 'kara-1000', 'fu-1000'].map(skuOf);

const FEATURES_L = [
  { Icon: Cup, t: 'Just add water', d: 'Milk, tea or coffee and sugar are already inside. Tear, pour, add water and stir — ready in 30 seconds.' },
  { Icon: Pin, t: 'Made in Gazipur', d: 'Manufactured, packed and marketed by Affan Food & Beverage in Tengra, Sreepur, Gazipur.' },
];
const FEATURES_R = [
  { Icon: Label, t: 'Labels in Bangla & English', d: 'Every pack lists its full ingredients and directions in both languages.' },
  { Icon: Shield, t: 'Batch & dates printed', d: 'Batch number, manufacturing date, expiry date and MRP on every single pack.' },
];

function Hero() {
  return (
    <section className="dk-hero">
      <div className="wrap">
        <div className="dk-giant" aria-hidden="true">{[...'PREMIX'].map((c, i) => <span key={i} style={{ animationDelay: `${i * 50}ms` }}>{c}</span>)}</div>

        {FLOATS.map((f, i) => (
          <div key={i} className="dk-float" aria-hidden="true" style={{ width: f.w, left: f.l, top: f.t, rotate: `${f.r}deg`, animationDelay: f.d }}>{f.el}</div>
        ))}

        <div className="dk-cluster">
          {CLUSTER.map(([id, h, dx, r, z], i) => {
            const p = PRODUCTS.find((x) => x.id === id);
            return (
              <img key={id} src={imgFor(p)} alt={`${p.name} sachet`}
                style={{ '--h': `${h}px`, '--x': `calc(50% + ${dx}px - ${(h * STICK) / 2}px)`, '--r': `${r}deg`, '--d': `${200 + i * 90}ms`, zIndex: z }} />
            );
          })}
        </div>

        <div className="dk-copy">
          <h1 className="sr-only">Affan tea, coffee and drink premix</h1>
          <div className="dk-kicker">Fresh &amp; delicious · Made in Gazipur</div>
          <div className="bn">প্রতিদিন এক কাপ ভালো চা ও কফি</div>
          <p>Tension kulfi tea, Kara milk tea, Fu coffee and C fruit drinks. Tear a sachet, add water, stir — a perfect cup every time.</p>
          <Link to="/shop" className="dk-order">
            <span className="btn btn-lime" style={{ minHeight: 46 }}>Order now</span>
            <span className="pill-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
          </Link>
        </div>

        <div className="dk-sticker" aria-hidden="true">
          <svg viewBox="0 0 100 100"><path fill="#fff" d={Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2, r = k % 2 ? 44 : 50; return `${k ? 'L' : 'M'}${50 + r * Math.cos(a)} ${50 + r * Math.sin(a)}`; }).join(' ') + 'Z'} /></svg>
          <b>12·14·20 g<small>3 sizes, 1 taste</small></b>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section dk-paper">
        <div className="wrap">
          <div className="dk-head reveal">
            <h2 className="dk-title">Best selling<br />in our shop</h2>
            <Link to="/shop">See all products →</Link>
          </div>
          <div className="pill-grid">
            {BEST.map((x) => <ProductCard key={x.key} p={x.p} s={x.s} />)}
          </div>
        </div>
      </section>

      <section className="section dk-paper-2">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' }}>
            <h2 className="dk-title">Every sachet is made with care</h2>
            <p style={{ color: 'var(--muted)', marginTop: 12 }}>Simple to make, honest about what's inside, and made right here in Bangladesh.</p>
          </div>
          <div className="dk-feat">
            <div className="col">
              {FEATURES_L.map(({ Icon, t, d }) => <div className="dk-box reveal" key={t}><h3><Icon size={18} />{t}</h3><p>{d}</p></div>)}
            </div>
            <div className="dk-center" aria-hidden="true">
              {[['kara', 300, '6%', -14], ['tension', 380, '33%', 0], ['fu', 300, '62%', 14]].map(([id, h, x, r]) => (
                <img key={id} src={imgFor(PRODUCTS.find((p) => p.id === id))} alt="" style={{ '--h': `${h}px`, '--x': x, '--r': `${r}deg`, zIndex: r === 0 ? 2 : 1 }} />
              ))}
            </div>
            <div className="col">
              {FEATURES_R.map(({ Icon, t, d }) => <div className="dk-box reveal" key={t}><h3><Icon size={18} />{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section dk-paper">
        <div className="wrap">
          <div className="dk-head reveal">
            <div><h2 className="dk-title">Shop by brand</h2><p style={{ color: 'var(--muted)', marginTop: 8 }}>Four brands, five flavours.</p></div>
            <Link to="/brands">All brands →</Link>
          </div>
          <div className="dk-brands">
            {PRODUCTS.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="dk-brand reveal">
                <div className="ph" style={{ background: p.accent }}><img src={imgFor(p)} alt={`${p.name} sachet`} loading="lazy" /></div>
                <div className="tx"><b>{p.name}</b><span className="bn">{p.bn}</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dk-paper-2"><div className="wrap"><DealerBand /></div></section>

      <section className="section dk-paper">
        <div className="wrap">
          <div className="dk-head reveal">
            <h2 className="dk-title">Our mission &amp; vision</h2>
            <Link to="/about/mission-vision">Read more →</Link>
          </div>
          <MissionVisionCards />
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/about" className="btn btn-navy">About Affan <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
