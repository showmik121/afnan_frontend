import { useState } from 'react';
import { Link } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { ArrowRight, Chat, Clock, Facebook, Mail, Phone, Pin, Plus, Youtube } from '../components/Icons.jsx';
import { ABOUT, COMPANY, FOUNDER, JOURNEY } from '../data/products.js';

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
              <h1>Made in Gazipur, since 2018</h1>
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

/* ---------------- Mission & vision ---------------- */
const VALUES = [
  { t: 'Quality', d: 'Careful mixing and measured portions, so every sachet tastes the same.' },
  { t: 'Taste', d: 'Flavours made for Bangladeshi taste: strong, milky and sweet.' },
  { t: 'Affordable', d: 'Small sachets for everyone, 1 kg packs for shops that serve hundreds.' },
  { t: 'Trust', d: 'Clear labels with ingredients, batch number and dates on every pack.' },
];
export function Mission() {
  return (
    <section className="sx sx-paper mvp" id="mission">
      <div className="wrap">
        <article className="mvp-row reveal">
          <img className="mvp-photo" src="/img/mission-mug.webp" alt="Two hands wrapped around a warm mug" loading="lazy" />
          <div className="mvp-copy">
            <h2>Our mission</h2>
            <p className="mvp-lead">To bring a rich, consistent and affordable cup of tea and coffee to every home, office and tong stall in Bangladesh.</p>
            </div>
        </article>
        <article className="mvp-row flip reveal">
          <img className="mvp-photo" src="/img/story-tea.webp" alt="" loading="lazy" />
          <div className="mvp-copy">
            <h2>Our vision</h2>
            <p className="mvp-lead">To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
            </div>
        </article>
        <div className="mvp-vhead reveal"><h2>What goes on the pack has to be true</h2></div>
        <div className="mvp-vals">
          {VALUES.map(({ t, d }) => (
            <div className="mvp-val reveal" key={t}>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Wholesale ---------------- */
const BENEFITS = [
  { t: 'Dealer pricing', d: 'Special prices on sachets and 1 kg packs for registered dealers.' },
  { t: '1 kg wholesale packs', d: 'Kara Milk Tea and Fu Coffee in 1 kg packs, about 50 to 83 cups each.' },
  { t: 'Fast-moving sachets', d: '12 g, 14 g and 20 g sachets that sell at every counter.' },
  { t: 'Delivery to your shop', d: 'We deliver stock to your shop. Just tell us your area.' },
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
            {BENEFITS.map(({ t, d }) => <div key={t}><div><h4>{t}</h4><p>{d}</p></div></div>)}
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
          <h3>Still have a question?</h3>
          <p>Call, WhatsApp or send us a message. Our team replies within one working day.</p>
          <Link to="/contact" className="zh-btn">Contact us <ArrowRight size={16} /></Link>
        </aside>
      </div>
    </Sec>
  );
}

/* ---------------- Contact ---------------- */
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

