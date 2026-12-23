import { useEffect, useState } from 'react';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { ArrowRight, Box, Chat, Clock, Coin, Cup, Eye, Label, Mail, Phone, Pin, Plus, Shield, Store, Target, Truck } from '../components/Icons.jsx';
import { ABOUT, COMPANY, FOUNDER, PRODUCTS, imgFor, sizeLabel, tk } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';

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
        <a href="#products" className="zs-shop">Shop now</a>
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
    <Sec id="about" no="01" label="About us" title="A good cup should be easy. We make it easy.">
      <div className="st">
        <figure className="st-visual">
          <img className="st-img" src="/img/story-tea.webp" alt="A cup of creamy milk tea with tea leaves, cardamom, coffee beans and orange" loading="lazy" />
          <span className="st-badge"><Pin size={16} /> Made in Gazipur</span>
          <figcaption>Tea · coffee · fruit — blended into one sachet</figcaption>
        </figure>
        <div className="st-copy">
          <p className="lead">{COMPANY.name} manufactures, packs and markets tea, coffee and drink premixes from Tengra, Sreepur, Gazipur.</p>
          <p>We blend milk, tea, coffee and flavour into a single sachet, so anyone can make a creamy, consistent cup with just water — at home, in the office or at the tong stall by the road.</p>
          <p>From home-style <b>Kara</b> milk tea to <b>Tension</b> kulfi tea, <b>Fu</b> 3-in-1 coffee and <b>C</b> fruit drinks, every product is made for real life: the morning rush, the office break and the long evening conversation.</p>
          <div className="st-stats">
            {STATS.map((s) => <div key={s.l}><b>{s.n}</b><span>{s.l}</span></div>)}
          </div>
        </div>
      </div>
      <div className="ab">
        <div className="ab-co">
          <h3>Company details</h3>
          <dl>
            {ABOUT.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <figure className="ab-fd">
          {FOUNDER.photo
            ? <img src={FOUNDER.photo} alt={FOUNDER.name} width="96" height="96" loading="lazy" />
            : <span className="ab-av" aria-hidden="true">{FOUNDER.initials}</span>}
          <blockquote>{FOUNDER.quote}</blockquote>
          <figcaption><b>{FOUNDER.name}</b><span>{FOUNDER.role}</span></figcaption>
        </figure>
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
  useEffect(() => {
    const f = (e) => { if (PRODUCTS.some((x) => x.id === e.detail)) { setPid(e.detail); setSi(0); } };
    window.addEventListener('select-product', f);
    return () => window.removeEventListener('select-product', f);
  }, []);

  return (
    <Sec id="products" no="02" label="Our products" tone="white" title="Five premixes. Every detail on the label."
      sub="Choose a product to see what is inside, how to make it and the pack sizes.">
      <div className="pr">
        <div className="pr-tabs" role="tablist" aria-label="Products">
          {PRODUCTS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === pid} className={x.id === pid ? 'on' : ''} onClick={() => pick(x.id)}>
              <img src={imgFor(x)} alt="" />
              <span>{x.name}</span>
            </button>
          ))}
        </div>

        <div className="pr-grid" key={p.id}>
          <div className={`pr-stage${p.scene ? ' scene' : ''}${p.scenePacks ? ' scene-packs' : ''}`} style={{ '--bg': p.bg, '--accent': p.accent, '--deep': p.deep, ...(p.scene ? { '--scene': `url(${p.scene})` } : {}) }}>
            <div className="pr-disc" aria-hidden="true" />
            {(() => {
              const small = p.sizes.filter((z) => !z.bulk);
              const hasKg = p.sizes.some((z) => z.bulk);
              return (
                <div className={`pr-line${hasKg ? ' has-kg' : ''}${p.sizes.length === 1 ? ' single' : ''}`} role="group" aria-label="Pack sizes">
                  {p.sizes.map((z, i) => {
                    const j = small.indexOf(z);
                    const rot = z.bulk ? 5 : (j - (small.length - 1) / 2) * 6;
                    return (
                      <button key={z.g} className={`pr-item${i === si ? ' on' : ''}${z.bulk ? ' kg' : ''}`} onClick={() => setSi(i)} aria-pressed={i === si}>
                        <div className="pk"><img src={imgFor(p, z)} alt={`${p.name} ${sizeLabel(z)}`} style={{ rotate: `${rot}deg` }} /></div>
                        <span>{z.bulk ? '1 kg' : `${z.g} g`}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })()}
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
          <img className="mv-photo mv-mug" src="/img/mission-mug.webp" alt="Two hands wrapped around a warm mug" loading="lazy" />
        </article>
        <article className="mv-c alt reveal">
          <span className="mv-ico"><Eye size={22} /></span>
          <h3>Our vision</h3>
          <p>To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
          <img className="mv-photo" src="/img/story-tea.webp" alt="" loading="lazy" />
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
const INK = '#C33F4B';
const ART = [
  /* Tear */
  <svg key="a" viewBox="0 0 240 170" role="img" aria-label="A sachet with a tear line near the top">
    <image href="/img/tension-12.webp" x="84" y="12" width="40" height="154" transform="rotate(-12 104 89)" />
    <path d="M70 40 L146 26" stroke={INK} strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
    <rect x="150" y="14" width="74" height="26" rx="13" fill={INK} />
    <text x="187" y="31.5" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FEF7EC" fontFamily="Poppins, sans-serif">Tear here</text>
  </svg>,
  /* Pour */
  <svg key="b" viewBox="0 0 240 170" role="img" aria-label="Powder pouring from a sachet into a cup">
    <image href="/img/how-pour.webp" x="0" y="0" width="240" height="170" preserveAspectRatio="xMidYMid slice" />
  </svg>,
  /* Add water */
  <svg key="c" viewBox="0 0 240 170" role="img" aria-label="Hot water being poured into a cup">
    <image href="/img/how-cup.webp" x="0" y="0" width="240" height="170" />
    <ellipse cx="122" cy="71" rx="49" ry="6.4" fill="#D8B88A" />
    <ellipse cx="122" cy="70" rx="42" ry="4" fill="#E7CFA8" opacity=".7" />
    <path d="M196 14 Q168 40 130 66" fill="none" stroke="#7DC0DA" strokeWidth="6" strokeLinecap="round" />
    {[[126, 64], [138, 68], [116, 69]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="2.4" fill="#7DC0DA" />)}
    <rect x="10" y="136" width="58" height="24" rx="12" fill={INK} />
    <text x="39" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FEF7EC" fontFamily="Poppins, sans-serif">80 ml</text>
  </svg>,
  /* Stir & enjoy */
  <svg key="d" viewBox="0 0 240 170" role="img" aria-label="A steaming cup of tea being stirred">
    <image href="/img/how-cup.webp" x="0" y="0" width="240" height="170" />
    <ellipse cx="122" cy="71" rx="49" ry="6.4" fill="#B98552" />
    <ellipse cx="122" cy="70" rx="36" ry="3.4" fill="#F1D9B0" opacity=".85" />
    {[100, 122, 144].map((x, i) => <path key={x} d={`M${x} ${58 - i * 3} q-6 -8 0 -16 q6 -8 0 -16`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity=".3" />)}
    <path d="M186 18 L126 70" stroke="#9AA5AD" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="125" cy="71" rx="6" ry="3" fill="#9AA5AD" />
  </svg>,
];
const TINT = ['#F7F7F9', '#F7F7F9', '#F7F7F9', '#F7F7F9'];
function HowTo() {
  return (
    <Sec id="how" no="04" label="How to make" tone="sage" center title="Four steps. Thirty seconds.">
      <ol className="hw">
        {STEPS.map(([t, d], i) => (
          <li key={t}>
            <figure className="hw-art" style={{ background: TINT[i] }}>{ART[i]}</figure>
            <span>{i + 1}</span>
            <h4>{t}</h4>
            <p>{d}</p>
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
  return (
    <Sec id="wholesale" no="05" label="Wholesale & dealers" tone="paper" title="Sell Affan in your shop, stall or office"
      sub="Dealer prices on sachets and on Kara and Fu 1 kg packs.">
      <div className="ws">
        <div className="ws-left">
          <figure className="st-visual ws-visual">
            <img className="ws-photo" src="/img/wholesale-1kg.webp" alt="Kara Milk Tea and Fu Coffee 1 kg packs" width="804" height="760" loading="lazy" />
          </figure>
          <div className="ws-ben">
            {BENEFITS.map(({ Icon, t, d }) => <div key={t}><span><Icon size={20} /></span><div><h4>{t}</h4><p>{d}</p></div></div>)}
          </div>
        </div>
        <div className="ws-right">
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
    <Sec id="faq" no="06" label="FAQ" tone="paper" center title="Frequently asked questions">
      <div className="fq-wrap">
        <div className="fq">
          {FAQS.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<Plus size={18} /></summary><p>{a}</p></details>)}
        </div>
        <aside className="fq-help">
          <span><Chat size={22} /></span>
          <h3>Still have a question?</h3>
          <p>Call, WhatsApp or send us a message. Our team replies within one working day.</p>
          <a href="#contact" className="zh-btn">Contact us <ArrowRight size={16} /></a>
        </aside>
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
        <div className="ct-cards">
          {CARDS.map(({ Icon, t, lines }) => (
            <div key={t}><span><Icon size={22} /></span><div><h4>{t}</h4>{lines.map((l) => <p key={l}>{l}</p>)}</div></div>
          ))}
          <div><span><Clock size={22} /></span><div><h4>Office hours</h4><p>{COMPANY.hours}</p></div></div>
        </div>
        <div><EnquiryForm /></div>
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
