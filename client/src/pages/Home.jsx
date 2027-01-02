import { Link } from 'react-router-dom';
import Banner from '../components/Banner.jsx';
import { Row, SkuCard, WideCard } from '../components/Shop.jsx';
import { Star } from '../components/Icons.jsx';
import { CARTON, PRODUCTS, REVIEWS, REVIEWS_ARE_SAMPLES, SKUS, STORY, byId, sizeLabel, skuOf, tk, unitPrice } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';
import { HowTo } from './sections.jsx';

const CATS = [
  ['Milk tea', '/products/kara', '/img/scene-kara.webp'],
  ['Kulfi tea', '/products/tension', '/img/scene-tension-2.webp'],
  ['Coffee', '/products?cat=coffee', '/img/scene-fu.webp'],
  ['Orange drink', '/products/c-orange', '/img/scene-c-orange.webp'],
  ['Mango drink', '/products/c-mango', '/img/scene-c-mango.webp'],
  ['1 kg packs', '/products?cat=bulk', '/img/wholesale-1kg.webp'],
];
const PICKS = ['tension-14', 'kara-14', 'fu-14', 'c-orange-10'];
const BRANDS = [['tension', 'Tension'], ['kara', 'Kara'], ['fu', 'Fu'], ['c-orange', 'C']];
const EG = skuOf('kara-14');
const sachets = (...cats) => SKUS.filter(({ p, s }) => cats.includes(p.cat) && !s.bulk);

function Stars({ n }) {
  return (
    <span className="sh-stars" aria-label={`${n} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={15} className={i <= n ? 'on' : ''} />)}
    </span>
  );
}

export default function Home() {
  useReveal([]);
  const { moment } = STORY;
  return (
    <div className="sh-home">
      <Banner />

      <section className="sh-sec" id="categories">
        <div className="cl-wrap">
          <h2 className="sh-title">Featured categories</h2>
          <div className="sh-cats photo">
            {CATS.map(([t, to, img]) => <Link key={t} to={to}><span><img src={img} alt="" loading="lazy" /></span>{t}</Link>)}
          </div>
        </div>
      </section>

      <section className="sh-sec" id="carton">
        <div className="cl-wrap">
          <div className="sh-carton">
            <div className="sh-carton-tx">
              <h2>How a carton is priced</h2>
              <p>Sachets are sold by the box, never one at a time. Count the sachets, multiply by the price printed on the pack, and that is what you pay.</p>
            </div>
            <div className="sh-carton-eq" aria-label={`One carton holds ${CARTON} sachets at ${tk(EG.s.price)} each, so it costs ${tk(unitPrice(EG.s))}`}>
              <div><b>{CARTON}</b><span>sachets</span></div>
              <i aria-hidden="true">&times;</i>
              <div><b>{tk(EG.s.price)}</b><span>each</span></div>
              <i aria-hidden="true">=</i>
              <div className="tot"><b>{tk(unitPrice(EG.s))}</b><span>one carton</span></div>
            </div>
            <p className="sh-carton-eg">Shown for {EG.p.name}, {sizeLabel(EG.s)}. Every size works the same way; only the 1 kg bags are sold singly.</p>
          </div>
        </div>
      </section>

      <section className="sh-sec" id="products">
        <div className="cl-wrap">
          <h2 className="sh-title">Our top picks</h2>
          <div className="sh-wides">{PICKS.map((k) => <WideCard key={k} sku={skuOf(k)} photo={skuOf(k).p.scene} />)}</div>
        </div>
      </section>

      <section className="sh-sec" id="brands">
        <div className="cl-wrap">
          <h2 className="sh-title">Our brands</h2>
          <div className="sh-brands">
            {BRANDS.map(([id, n]) => <Link key={id} to={n === 'C' ? '/products?cat=drink' : `/products/${id}`}><b lang="bn">{byId(id).bnBrand}</b><span>{n}</span></Link>)}
          </div>
        </div>
      </section>

      <Row title="Milk tea and kulfi tea" to="/products?cat=tea">{sachets('tea').map((k) => <SkuCard key={k.key} sku={k} />)}</Row>

      <section className="sh-sec" id="moment">
        <div className="cl-wrap">
          <div className="sh-moment">
            <img src={moment.photo} alt="" loading="lazy" />
            <div>
              <span className="sh-eyebrow">{moment.eyebrow}</span>
              <h2>{moment.title}</h2>
              <p>{moment.body}</p>
              <Link to={moment.cta[1]} className="cl-btn">{moment.cta[0]}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sh-sec" id="bulk">
        <div className="cl-wrap">
          <header className="sh-head"><h2>1 kg packs</h2><span><Link to="/products?cat=bulk">View all</Link></span></header>
          <p className="sh-sub left">The only packs you can buy one at a time.</p>
          <div className="sh-wides">{SKUS.filter(({ s }) => s.bulk).map((k) => <WideCard key={k.key} sku={k} photo={k.p.bulkPhoto} />)}</div>
        </div>
      </section>

      <Row title="Coffee and fruit drinks" to="/products">{sachets('coffee', 'drink').map((k) => <SkuCard key={k.key} sku={k} />)}</Row>

      <section className="sh-sec" id="reviews">
        <div className="cl-wrap">
          <h2 className="sh-title">What people say</h2>
          {REVIEWS_ARE_SAMPLES && <p className="sh-sub warn">Sample reviews for layout only &mdash; replace with real customer feedback before advertising the site.</p>}
          <div className="sh-reviews">
            {REVIEWS.map((r) => (
              <figure key={r.id}>
                <Stars n={r.stars} />
                <blockquote>{r.text}</blockquote>
                <figcaption><b>{r.name}</b><span>{r.place}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-sec" id="wholesale">
        <div className="cl-wrap">
          <div className="sh-strip">
            <div><h2>Sell Affan in your shop or stall</h2><p>Dealer prices on all {PRODUCTS.length} products, by the carton and on 1 kg bags.</p></div>
            <Link to="/wholesale" className="cl-btn">Become a dealer</Link>
          </div>
        </div>
      </section>

      <HowTo />
    </div>
  );
}
