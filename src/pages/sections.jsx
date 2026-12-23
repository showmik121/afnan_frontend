import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { ArrowRight, Box, Chat, Clock, Coin, Cup, Eye, Facebook, Label, Mail, Phone, Pin, Plus, Shield, Store, Target, Truck, Youtube } from '../components/Icons.jsx';
import { ABOUT, COMPANY, FOUNDER, JOURNEY, PRODUCTS, imgFor, sizeLabel, tk } from '../data/products.js';

/* ---------------- Section frame ---------------- */
export function Sec({ id, no, label, title, sub, tone = 'paper', children, center, hideHead }) {
  return (
    <section className={`sx sx-${tone}`} id={id}>
      <div className="wrap">
        {!hideHead && (
          <header className={`sx-head reveal${center ? ' center' : ''}`}>
            <span className="sx-no"><span className="n">{no} <i /></span>{label}</span>
            <h2>{title}</h2>
            {sub && <p>{sub}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export const STATS = [
  { n: String(PRODUCTS.length), l: 'Premix products' },
  { n: '3', l: 'Sachet sizes' },
  { n: '1 kg', l: 'Packs for shops' },
  { n: '1', l: 'Sachet, one cup' },
];

function FounderPhoto() {
  const [bad, setBad] = useState(false);
  if (!FOUNDER.photo || bad) return <span className="ap-av" role="img" aria-label={FOUNDER.name}>{FOUNDER.initials}</span>;
  return <img src={FOUNDER.photo} alt={`${FOUNDER.name}, ${FOUNDER.role}`} width="800" height="969" loading="lazy" onError={() => setBad(true)} />;
}

export function About() {
  return (
    <>
      <section className="sx sx-paper ap-co" id="about">
        <div className="wrap">
          <div className="ap-split">
            <div className="ap-copy reveal">
              <span className="ap-kicker">Our company</span>
              <h1>Made in Gazipur, made for every cup.</h1>
              <p className="ap-lead">{COMPANY.name} manufactures, packs and markets tea, coffee and fruit-drink premixes from Tengra, Sreepur, Gazipur.</p>
              <p>Since 2018 our whole production line has stood in Tengra, close to the main road for easy transport and smooth distribution. Every sachet blends milk, tea, coffee and flavour, so anyone can make a creamy, consistent cup with just water, at home, in the office or at the tong stall.</p>
              <p>Kara Milk Tea, Tension Kulfi Tea, Fu Coffee 3 in 1, C Orange and C Mango come in 12 g, 14 g and 20 g sachets, and Kara and Fu also in 1 kg packs for shops. As demand grows, the factory keeps improving its capacity.</p>
              <div className="ap-links">
                <Link to="/products" className="more">Our products <ArrowRight size={16} /></Link>
                <Link to="/mission" className="ap-ghost">Mission &amp; vision</Link>
              </div>
            </div>
            <figure className="ap-photo reveal">
              <img src="/img/factory.webp" alt="Aerial view of the Affan Food & Beverage factory beside the road and river in Tengra, Sreepur" width="1344" height="756" loading="lazy" />
              <figcaption><Pin size={16} /> Our factory, Tengra, Sreepur</figcaption>
            </figure>
          </div>

          <div className="ap-stats reveal">
            {STATS.map((x) => <div key={x.l}><b>{x.n}</b><span>{x.l}</span></div>)}
          </div>

          <div className="ap-facts reveal">
            <h3>Company details</h3>
            <dl>{ABOUT.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="sx sx-white ap-jr" id="journey">
        <div className="wrap">
          <header className="sx-head center reveal"><span className="sx-no"><span className="n">03 <i /></span>Our journey</span><h2>How we got here</h2></header>
          <ol className="ap-tl">
            {JOURNEY.map(([y, t, d]) => <li key={y} className="reveal"><b>{y}</b><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="ap-fd" id="founder">
        <div className="wrap">
          <figure className="ap-fd-photo reveal"><FounderPhoto /></figure>
          <div className="ap-fd-copy reveal">
            <span className="ap-kicker">Founder</span>
            <blockquote>{FOUNDER.quote}</blockquote>
            <p className="ap-fd-name"><b>{FOUNDER.name}</b><span>{FOUNDER.role}</span></p>
          </div>
        </div>
      </section>

      <section className="sx sx-paper ap-cta" id="join">
        <div className="wrap">
          <h2>Want Affan in your shop?</h2>
          <p>Dealer prices on sachets and 1 kg packs, delivered to you.</p>
          <div className="ap-links">
            <Link to="/wholesale" className="more">Become a dealer <ArrowRight size={16} /></Link>
            <Link to="/contact" className="ap-ghost">Talk to us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Products (catalogue page) ---------------- */
const CATS = [['all', 'All'], ['tea', 'Tea'], ['coffee', 'Coffee'], ['drink', 'Drinks']];
const fromPrice = (p) => Math.min(...p.sizes.map((z) => z.price));
const packLabel = (z) => (z.bulk ? '1 kg' : `${z.g} g`);

export function Products() {
  const [sp, setSp] = useSearchParams();
  const want = sp.get('p');
  const pid = PRODUCTS.some((x) => x.id === want) ? want : PRODUCTS[0].id;
  const p = PRODUCTS.find((x) => x.id === pid);
  const [cat, setCat] = useState('all');
  const [si, setSi] = useState(0);
  const detail = useRef(null);
  const s = p.sizes[Math.min(si, p.sizes.length - 1)];
  const shown = PRODUCTS.filter((x) => cat === 'all' || x.cat === cat);
  useEffect(() => { setSi(0); }, [pid]);

  const pick = (id) => {
    setSp({ p: id }, { replace: true });
    requestAnimationFrame(() => requestAnimationFrame(() => detail.current && detail.current.scrollIntoView({ block: 'start' })));
  };
  const steps = s.bulk
    ? ['Take one level serving, about 12 to 20 g.', `Add hot water to a cup and mix in the serving.`, 'Stir well and enjoy.']
    : ['Pour the sachet into a cup.', `Add ${s.ml} ml ${s.hot ? 'hot ' : ''}water.`, 'Stir well and enjoy.'];

  return (
    <section className="sx sx-paper pg" id="products">
      <div className="wrap">
        <div className="pg-bar">
          <div className="pg-filter" role="group" aria-label="Filter by type">
            {CATS.map(([k, l]) => (
              <button key={k} className={cat === k ? 'on' : ''} aria-pressed={cat === k} onClick={() => setCat(k)}>
                {l}<i>{k === 'all' ? PRODUCTS.length : PRODUCTS.filter((x) => x.cat === k).length}</i>
              </button>
            ))}
          </div>
          <span className="pg-count">{shown.length} {shown.length === 1 ? 'product' : 'products'}</span>
        </div>

        <ul className="pg-cards" role="tablist" aria-label="Products">
          {shown.map((x) => (
            <li key={x.id}>
              <button role="tab" aria-selected={x.id === pid} className={`pg-card${x.id === pid ? ' on' : ''}`} onClick={() => pick(x.id)} style={{ '--bg': x.bg, '--deep': x.deep, '--accent': x.accent }}>
                <span className="pg-card-img"><img src={x.scene || imgFor(x)} alt="" loading="lazy" /><em className="pg-card-cat">{x.cat === 'drink' ? 'Drink' : x.cat === 'coffee' ? 'Coffee' : 'Tea'}</em></span>
                <span className="pg-card-name">{x.name}</span>
                <span className="pg-card-type">{x.type}</span>
                <span className="pg-card-foot"><b>From {tk(fromPrice(x))}</b><em>{x.sizes.length} {x.sizes.length === 1 ? 'pack' : 'packs'}</em></span>
              </button>
            </li>
          ))}
        </ul>

        <article className="pg-detail" ref={detail} key={p.id} aria-live="polite" style={{ '--bg': p.bg, '--deep': p.deep, '--accent': p.accent }}>
          <div className={`pr-stage${p.scene ? ' scene' : ''}${p.scenePacks ? ' scene-packs' : ''}${p.sceneRatio ? ' scene-tall' : ''}`} style={{ ...(p.sceneRatio ? { aspectRatio: p.sceneRatio } : {}), '--bg': p.bg, '--accent': p.accent, '--deep': p.deep, ...(p.scene ? { '--scene': `url(${p.scene})` } : {}) }}>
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
                        <span>{packLabel(z)}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })()}
          </div>

          <div className="pg-info">
            <span className="pg-kicker">{p.collection}</span>
            <h2>{p.name}</h2>
            <p className="pg-bn" lang="bn">{p.bn}</p>
            <p className="pg-desc">{p.about}</p>
            <div className="pg-chips">{p.chips.map((c) => <span key={c}>{c}</span>)}</div>

            <div className="pg-buy">
              {p.sizes.length > 1 && <div className="pg-sizes" role="radiogroup" aria-label="Choose pack size">
                {p.sizes.map((z, i) => (
                  <button key={z.g} role="radio" aria-checked={i === si} className={i === si ? 'on' : ''} onClick={() => setSi(i)}>
                    <b>{packLabel(z)}</b><span>{tk(z.price)}</span>
                  </button>
                ))}
              </div>}
              <div className="pg-price">
                <div><small>MRP, {sizeLabel(s)}</small><strong>{tk(s.price)}</strong></div>
                <p>{s.bulk ? 'About 50 to 83 cups' : `Makes 1 cup, ${s.ml} ml`}</p>
              </div>
            </div>

            <ol className="pg-steps">
              {steps.map((t, i) => (
                <li key={i}><span>{i + 1}</span>{t}</li>
              ))}
            </ol>

            <details className="pg-acc">
              <summary>Ingredients</summary>
              <p>{p.ing}</p>
              {p.bnIng && <p lang="bn" className="pg-bn-text">{p.bnIng}</p>}
            </details>
            <details className="pg-acc">
              <summary>Directions in Bangla</summary>
              <p lang="bn" className="pg-bn-text">{p.bnHow}</p>
            </details>
            <p className="pg-note">Sample prices. The final MRP is printed on every pack.</p>

            <div className="pg-cta">
              <Link to="/contact" className="more">Ask about {p.name} <ArrowRight size={16} /></Link>
              <Link to="/wholesale" className="pg-ghost">Stock it in your shop</Link>
            </div>
          </div>
        </article>

        <div className="pg-all">
          <h2>All packs at a glance</h2>
          <div className="pg-table" role="table" aria-label="All products and pack prices">
            <div className="pg-tr pg-th" role="row">
              <span role="columnheader">Product</span>
              {['12 g', '14 g', '20 g', '10 g', '1 kg'].map((h) => <span role="columnheader" key={h}>{h}</span>)}
            </div>
            {PRODUCTS.map((x) => (
              <button key={x.id} role="row" className={`pg-tr${x.id === pid ? ' on' : ''}`} onClick={() => pick(x.id)} style={{ '--bg': x.bg, '--deep': x.deep }}>
                <span role="cell" className="pg-td-name"><img src={imgFor(x)} alt="" loading="lazy" /><b>{x.name}</b></span>
                {[12, 14, 20, 10, 1000].map((g) => {
                  const z = x.sizes.find((y) => y.g === g);
                  return <span role="cell" key={g} data-h={g === 1000 ? '1 kg' : `${g} g`} className={z ? '' : 'na'}>{z ? tk(z.price) : '\u2013'}</span>;
                })}
              </button>
            ))}
          </div>
          <p className="pg-note">Sample prices. Tap a row to open the product.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Mission & vision ---------------- */
const VALUES = [
  { Icon: Shield, t: 'Quality', d: 'Careful mixing and measured portions, so every sachet tastes the same.' },
  { Icon: Cup, t: 'Taste', d: 'Flavours made for Bangladeshi taste: strong, milky and sweet.' },
  { Icon: Coin, t: 'Affordable', d: 'Small sachets for everyone, 1 kg packs for shops that serve hundreds.' },
  { Icon: Label, t: 'Trust', d: 'Clear labels with ingredients, batch number and dates on every pack.' },
];
export function Mission() {
  return (
    <section className="sx sx-paper mvp" id="mission">
      <div className="wrap">
        <article className="mvp-row reveal">
          <img className="mvp-photo" src="/img/mission-mug.webp" alt="Two hands wrapped around a warm mug" loading="lazy" />
          <div className="mvp-copy">
            <span className="mvp-eyebrow"><Target size={16} /> Our mission</span>
            <p className="mvp-lead">To bring a rich, consistent and affordable cup of tea and coffee to every home, office and tong stall in Bangladesh.</p>
            <ul className="mvp-pts">
              <li>Same taste in every sachet</li>
              <li>Prices a tong stall can afford</li>
              <li>Made in Gazipur</li>
            </ul>
          </div>
        </article>
        <article className="mvp-row flip reveal">
          <img className="mvp-photo" src="/img/story-tea.webp" alt="" loading="lazy" />
          <div className="mvp-copy">
            <span className="mvp-eyebrow"><Eye size={16} /> Our vision</span>
            <p className="mvp-lead">To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
            <ul className="mvp-pts">
              <li>Quality people can taste</li>
              <li>Labels people can trust</li>
              <li>A pack for every kind of shop</li>
            </ul>
          </div>
        </article>
        <div className="mvp-vhead reveal"><span className="mvp-eyebrow">What we stand for</span><h2>Four promises on every pack</h2></div>
        <div className="mvp-vals">
          {VALUES.map(({ Icon, t, d }, i) => (
            <div className="mvp-val reveal" key={t}>
              <span className="mvp-no">0{i + 1}</span>
              <span className="mvp-ico"><Icon size={22} /></span>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
        <div className="mvp-cta reveal">
          <div><h3>Taste the promise</h3><p>Five premixes, ready in 30 seconds.</p></div>
          <Link className="btn btn-primary" to="/products">See our products <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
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
export function HowTo() {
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
export function Wholesale({ hideHead }) {
  return (
    <Sec id="wholesale" hideHead={hideHead} no="05" label="Wholesale & dealers" tone="paper" title="Sell Affan in your shop, stall or office"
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
  ['What is in each premix?', 'Every pack lists its full ingredients. You can also read them in the Products page.'],
  ['Where are your products made?', 'All Affan premixes are manufactured, packed and marketed by Affan Food & Beverage in Tengra, Sreepur, Gazipur.'],
  ['How do I check the expiry date?', 'The batch number, manufacturing date, expiry date and MRP are printed on every pack.'],
  ['Can I buy in bulk for my shop?', 'Yes. Kara Milk Tea and Fu Coffee come in 1 kg packs, and dealers get special prices on sachets too. Send a dealer enquiry from the Wholesale page.'],
  ['Where can I buy Affan?', 'Send us a message or call us, and our team will tell you the nearest dealer or how to place an order.'],
];
export function Faq() {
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
          <Link to="/contact" className="zh-btn">Contact us <ArrowRight size={16} /></Link>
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
export function Contact({ hideHead }) {
  return (
    <Sec id="contact" hideHead={hideHead} no="07" label="Contact" tone="sage" title="Let's talk" sub="Questions about our products, a dealership or an order? We're happy to help.">
      <div className="ct ct-v2">
        <div><EnquiryForm /></div>
        <aside className="ct-info">
          <div className="ct-block">
            <h3>Head office &amp; factory</h3>
            <p className="ct-name">{COMPANY.name}</p>
            <p>{COMPANY.address}</p>
            <ul>
              <li><Phone size={18} /><span><b>Phone</b>{COMPANY.phone}</span></li>
              <li><Chat size={18} /><span><b>WhatsApp</b>{COMPANY.whatsapp}</span></li>
              <li><Mail size={18} /><span><b>Email</b>{COMPANY.email}</span></li>
              <li><Clock size={18} /><span><b>Office hours</b>{COMPANY.hours}</span></li>
            </ul>
          </div>
          <div className="ct-block">
            <h3>Follow us</h3>
            <div className="ct-social">
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="WhatsApp"><Chat size={20} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
            </div>
          </div>
        </aside>
      </div>
    </Sec>
  );
}

export { BENEFITS, DSTEPS, CARDS };
