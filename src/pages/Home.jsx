import { useState } from 'react';
import EnquiryForm from '../components/EnquiryForm.jsx';
import CardDecor from '../components/CardDecor.jsx';
import { ArrowRight, Box, Chat, Clock, Coin, Cup, Eye, Label, Mail, Phone, Pin, Plus, Shield, Store, Target, Truck } from '../components/Icons.jsx';
import { COMPANY, PRODUCTS, SKUS, imgFor, sizeLabel, tk } from '../data/products.js';
import { PHOTOS, photo } from '../data/photos.js';
import useReveal from '../hooks/useReveal.js';

/* ---------------- Hero ---------------- */
// [id, left %, height (cqw), rotation, z] — static, no motion.
const PACKS = [
  ['kara', 25, 64, -9, 2],
  ['tension', 43, 76, -3, 4],
  ['fu', 61, 66, 7, 3],
  ['c-orange', 79, 56, 13, 1],
];
const LEAF = (c) => (<svg viewBox="0 0 60 90"><path d="M30 2C6 26 4 60 30 88 56 60 54 26 30 2z" fill={c} /><path d="M30 10v74" stroke="rgba(255,255,255,.45)" strokeWidth="2" /></svg>);
const BEAN = (<svg viewBox="0 0 60 80"><ellipse cx="30" cy="40" rx="26" ry="36" fill="#5B2E1A" /><path d="M30 6c-12 16 12 52 0 68" stroke="rgba(0,0,0,.4)" strokeWidth="4" fill="none" /></svg>);
const SLICE = (<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#F7A21B" /><circle cx="50" cy="50" r="40" fill="#FFC765" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M50 50 L${50 + 36 * Math.cos(((a - 22) * Math.PI) / 180)} ${50 + 36 * Math.sin(((a - 22) * Math.PI) / 180)} A36 36 0 0 1 ${50 + 36 * Math.cos(((a + 22) * Math.PI) / 180)} ${50 + 36 * Math.sin(((a + 22) * Math.PI) / 180)}z`} fill="#FFB238" stroke="#FFF1D0" strokeWidth="2" />)}</svg>);
// [element, width cqw, left %, top %, rotation, z]
const DECOR = [
  [LEAF('#2F7D3A'), 9, 9, 18, -30, 1],
  [LEAF('#1F5F2E'), 8, 58, 4, 25, 1],
  [LEAF('#3E9A46'), 10, 88, 66, 40, 5],
  [SLICE, 15, 86, 12, 0, 5],
  [BEAN, 5, 14, 70, 30, 5],
  [BEAN, 4, 70, 80, -20, 5],
];

function Hero() {
  return (
    <section className="zh" id="home">
      <div className="zh-card">
        <div className="zh-in">
          <div className="zh-copy">
            <h1>Fresh Tea,<br />Brighter<br />Days</h1>
            <p>Tea, coffee and fruit drinks in a sachet.<br />Tear, pour, stir — a better cup every day.</p>
            <a href="#products" className="zh-btn">Explore Products <ArrowRight size={16} /></a>
            <ul className="zh-trust">
              <li><span><Cup size={18} /></span>Just add<br />water</li>
              <li><span><Pin size={18} /></span>Made in<br />Gazipur</li>
              <li><span><Shield size={18} /></span>Batch &amp; dates<br />on every pack</li>
            </ul>
          </div>
          <div className="zh-stage" aria-hidden="false">
            <i className="zh-c zh-c1" /><i className="zh-c zh-c2" /><i className="zh-c zh-c3" />
            {DECOR.map(([el, w, l, t, r, z], i) => (
              <div key={i} className="zh-deco" aria-hidden="true" style={{ width: `${w}cqw`, left: `${l}%`, top: `${t}%`, rotate: `${r}deg`, zIndex: z }}>{el}</div>
            ))}
            {PACKS.map(([id, l, h, r, z]) => {
              const p = PRODUCTS.find((x) => x.id === id);
              return (
                <img key={id} className="zh-pack" src={imgFor(p)} alt={`${p.name} sachet`}
                  style={{ height: `${h}cqw`, left: `${l}%`, rotate: `${r}deg`, zIndex: z }} />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Section frame ---------------- */
function Sec({ id, no, label, title, sub, tone = 'paper', children, center }) {
  return (
    <section className={`sx sx-${tone}`} id={id}>
      <div className="wrap">
        <header className={`sx-head reveal${center ? ' center' : ''}`}>
          <span className="sx-no">{no} <i />{label}</span>
          <h2>{title}</h2>
          {sub && <p>{sub}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

/* ---------------- Story ---------------- */
const STATS = [
  { n: String(PRODUCTS.length), l: 'Premix products' },
  { n: '3', l: 'Sachet sizes' },
  { n: '1 kg', l: 'Packs for shops' },
  { n: '1', l: 'Sachet, one cup' },
];
function Story() {
  return (
    <Sec id="story" no="01" label="Our story" title="A good cup should be easy. We make it easy.">
      <div className="st">
        <figure className="st-photo reveal">
          <img src={photo('plantation', 1200)} alt={PHOTOS.plantation.alt} loading="lazy" />
          <figcaption>Tea · coffee · fruit — blended into one sachet</figcaption>
        </figure>
        <div className="st-copy reveal">
          <p className="lead">{COMPANY.name} manufactures, packs and markets tea, coffee and drink premixes from Tengra, Sreepur, Gazipur.</p>
          <p>We blend milk, tea, coffee and flavour into a single sachet, so anyone can make a creamy, consistent cup with just water — at home, in the office or at the tong stall by the road.</p>
          <p>From home-style <b>Kara</b> milk tea to <b>Tension</b> kulfi tea, <b>Fu</b> 3-in-1 coffee and <b>C</b> fruit drinks, every product is made for real life: the morning rush, the office break and the long evening conversation.</p>
          <div className="st-stats">
            {STATS.map((s) => <div key={s.l}><b>{s.n}</b><span>{s.l}</span></div>)}
          </div>
        </div>
      </div>
    </Sec>
  );
}

/* ---------------- Products (detail showcase) ---------------- */
function Products() {
  const [pid, setPid] = useState(PRODUCTS[0].id);
  const p = PRODUCTS.find((x) => x.id === pid);
  const [si, setSi] = useState(0);
  const s = p.sizes[Math.min(si, p.sizes.length - 1)];
  const pick = (id) => { setPid(id); setSi(0); };

  return (
    <Sec id="products" no="02" label="Our products" tone="white" title="Five premixes. Every detail on the label."
      sub="Choose a product to see what is inside, how to make it and the pack sizes.">
      <div className="pr">
        <div className="pr-tabs reveal" role="tablist" aria-label="Products">
          {PRODUCTS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === pid} className={x.id === pid ? 'on' : ''} onClick={() => pick(x.id)}>
              <img src={imgFor(x)} alt="" />
              <span>{x.name}</span>
            </button>
          ))}
        </div>

        <div className="pr-grid" key={p.id}>
          <div className="pr-stage" style={{ '--photo': `url(${photo(p.id, 1000)})`, '--accent': p.accent }}>
            <div className="pr-veil" style={{ background: `linear-gradient(160deg, ${p.deep}E6, ${p.deep}99 60%, ${p.accent}66)` }} />
            <CardDecor kind={p.decor} color="#ffffff" />
            <img className={`pr-pack${s.bulk ? ' kg' : ''}`} src={imgFor(p, s)} alt={`${p.name} ${sizeLabel(s)}`} />
            <div className="pr-sizes" role="group" aria-label="Pack size">
              {p.sizes.map((z, i) => (
                <button key={z.g} className={i === si ? 'on' : ''} onClick={() => setSi(i)}>{z.bulk ? '1 kg' : `${z.g} g`}</button>
              ))}
            </div>
            <span className="pr-credit">Photo: {PHOTOS[p.id].by} / Unsplash</span>
          </div>

          <div className="pr-info">
            <div className="pr-kicker" style={{ color: p.deep }}>{p.collection}</div>
            <h3>{p.name}</h3>
            <p className="pr-type">{p.type}</p>
            <p className="pr-desc">{p.about}</p>
            <div className="pr-chips">{p.chips.map((c) => <span key={c} style={{ background: p.bg, color: p.deep }}>{c}</span>)}</div>

            <dl className="pr-facts">
              <div><dt>Selected pack</dt><dd>{sizeLabel(s)} · MRP {tk(s.price)}</dd></div>
              <div><dt>How to make</dt><dd>{s.bulk ? 'Use one level serving per cup — about 12 to 20 g — and add hot water, then stir.' : `Pour the sachet into a cup, add ${s.ml} ml ${s.hot ? 'hot ' : ''}water and stir well.`}</dd></div>
              <div><dt>Ingredients</dt><dd>{p.ing}</dd></div>
            </dl>

            <table className="pr-table">
              <thead><tr><th>Pack</th><th>Makes</th><th>MRP</th></tr></thead>
              <tbody>
                {p.sizes.map((z) => (
                  <tr key={z.g} className={z === s ? 'on' : ''}>
                    <td>{sizeLabel(z)}</td>
                    <td>{z.bulk ? '≈ 50–83 cups' : `1 cup · ${z.ml} ml`}</td>
                    <td>{tk(z.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="pr-note">Sample prices — final MRP is printed on every pack.</p>

            <div className="pr-cta">
              <a href="#contact" className="btn btn-navy">Ask about {p.name} <ArrowRight size={16} /></a>
              <a href="#wholesale" className="btn btn-outline">Stock it in your shop</a>
            </div>
          </div>
        </div>
      </div>
    </Sec>
  );
}

/* ---------------- Mission & vision ---------------- */
const VALUES = [
  { Icon: Shield, t: 'Quality', d: 'Careful mixing and measured portions, so every sachet tastes the same.' },
  { Icon: Cup, t: 'Taste', d: 'Flavours made for Bangladeshi taste: strong, milky and sweet.' },
  { Icon: Coin, t: 'Affordable', d: 'Small sachets for everyone, 1 kg packs for shops that serve hundreds.' },
  { Icon: Label, t: 'Trust', d: 'Clear labels with ingredients, batch number and dates on every pack.' },
];
function Mission() {
  return (
    <Sec id="mission" no="03" label="Mission & vision" tone="forest" title="What drives us"
      sub="Where we are going, and the promises we keep on the way.">
      <div className="mv">
        <article className="mv-c reveal">
          <span className="mv-ico"><Target size={22} /></span>
          <h3>Our mission</h3>
          <p>To bring a rich, consistent and affordable cup of tea and coffee to every home, office and tong stall in Bangladesh.</p>
        </article>
        <article className="mv-c alt reveal">
          <span className="mv-ico"><Eye size={22} /></span>
          <h3>Our vision</h3>
          <p>To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
        </article>
      </div>
      <div className="vl">
        {VALUES.map(({ Icon, t, d }) => (
          <div className="vl-c reveal" key={t}><Icon size={22} /><h4>{t}</h4><p>{d}</p></div>
        ))}
      </div>
    </Sec>
  );
}

/* ---------------- How it works ---------------- */
const STEPS = [
  ['Tear', 'Tear open a sachet at the notch.'],
  ['Pour', 'Empty it into your cup.'],
  ['Add water', 'Hot water: 80 ml for 12 g, 90 ml for 14 g, 150 ml for 20 g.'],
  ['Stir & enjoy', 'Stir well and your cup is ready in about 30 seconds.'],
];
function HowTo() {
  return (
    <Sec id="how" no="04" label="How to make" tone="sage" center title="Four steps. Thirty seconds.">
      <ol className="hw">
        {STEPS.map(([t, d], i) => (
          <li className="reveal" key={t} style={{ transitionDelay: `${i * 80}ms` }}>
            <span>{i + 1}</span><h4>{t}</h4><p>{d}</p>
          </li>
        ))}
      </ol>
    </Sec>
  );
}

/* ---------------- Wholesale ---------------- */
const BENEFITS = [
  { Icon: Coin, t: 'Dealer pricing', d: 'Special prices on sachets and 1 kg packs for registered dealers.' },
  { Icon: Box, t: '1 kg wholesale packs', d: 'Kara Milk Tea and Fu Coffee in 1 kg packs — about 50 to 83 cups each.' },
  { Icon: Store, t: 'Fast-moving sachets', d: '12 g, 14 g and 20 g sachets that sell at every counter.' },
  { Icon: Truck, t: 'Delivery to your shop', d: 'We deliver stock to your shop — just tell us your area.' },
];
const DSTEPS = [
  ['Send an enquiry', 'Fill in the form with your shop, area and monthly quantity.'],
  ['We call you', 'Our team calls to share dealer prices and answer questions.'],
  ['Start selling', 'Place your first order and we deliver to your shop.'],
];
function Wholesale() {
  const bulk = SKUS.filter((x) => x.s.bulk);
  return (
    <Sec id="wholesale" no="05" label="Wholesale & dealers" tone="paper" title="Sell Affan in your shop, stall or office"
      sub="Dealer prices on sachets and on Kara and Fu 1 kg packs.">
      <div className="ws">
        <div className="ws-left reveal">
          <div className="ws-photo" style={{ backgroundImage: `url(${photo('stall', 1000)})` }}>
            <div className="ws-packs">{bulk.map((x) => <img key={x.key} src={imgFor(x.p, x.s)} alt={`${x.p.name} 1 kg pack`} loading="lazy" />)}</div>
            <span className="pr-credit">Photo: {PHOTOS.stall.by} / Unsplash</span>
          </div>
          <div className="ws-ben">
            {BENEFITS.map(({ Icon, t, d }) => <div key={t}><span><Icon size={20} /></span><div><h4>{t}</h4><p>{d}</p></div></div>)}
          </div>
        </div>
        <div className="ws-right reveal">
          <ol className="ds">
            {DSTEPS.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><h4>{t}</h4><p>{d}</p></div></li>)}
          </ol>
          <EnquiryForm dealer />
        </div>
      </div>
    </Sec>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  ['How much water do I add?', 'Tea and coffee premixes: 80 ml of water for a 12 g sachet, 90 ml for 14 g and 150 ml for 20 g. C Orange and C Mango: one 10 g sachet with 200 ml of hot water. Stir well.'],
  ['What is in each premix?', 'Every pack lists its full ingredients. You can also read them in the Products section above.'],
  ['Where are your products made?', 'All Affan premixes are manufactured, packed and marketed by Affan Food & Beverage in Tengra, Sreepur, Gazipur.'],
  ['How do I check the expiry date?', 'The batch number, manufacturing date, expiry date and MRP are printed on every pack.'],
  ['Can I buy in bulk for my shop?', 'Yes. Kara Milk Tea and Fu Coffee come in 1 kg packs, and dealers get special prices on sachets too. Send a dealer enquiry from the Wholesale section.'],
  ['Where can I buy Affan?', 'Send us a message or call us, and our team will tell you the nearest dealer or how to place an order.'],
];
function Faq() {
  return (
    <Sec id="faq" no="06" label="FAQ" tone="white" center title="Frequently asked questions">
      <div className="fq reveal">
        {FAQS.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18} /></summary><p>{a}</p></details>)}
      </div>
    </Sec>
  );
}

/* ---------------- Contact ---------------- */
const CARDS = [
  { Icon: Pin, t: 'Visit us', lines: [COMPANY.name, COMPANY.address] },
  { Icon: Phone, t: 'Call or WhatsApp', lines: [COMPANY.phone, `WhatsApp: ${COMPANY.whatsapp}`] },
  { Icon: Mail, t: 'Email us', lines: [COMPANY.email, 'We reply within one working day'] },
];
function Contact() {
  return (
    <Sec id="contact" no="07" label="Contact" tone="sage" title="Let's talk" sub="Questions about our products, a dealership or an order? We're happy to help.">
      <div className="ct">
        <div className="ct-cards reveal">
          {CARDS.map(({ Icon, t, lines }) => (
            <div key={t}><span><Icon size={22} /></span><div><h4>{t}</h4>{lines.map((l) => <p key={l}>{l}</p>)}</div></div>
          ))}
          <div><span><Clock size={22} /></span><div><h4>Office hours</h4><p>{COMPANY.hours}</p></div></div>
        </div>
        <div className="reveal"><EnquiryForm /></div>
      </div>
    </Sec>
  );
}

export default function Home() {
  useReveal([]);
  return (
    <>
      <Hero />
      <Story />
      <Products />
      <Mission />
      <HowTo />
      <Wholesale />
      <Faq />
      <Contact />
    </>
  );
}
