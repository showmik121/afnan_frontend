import { Link } from 'react-router-dom';
import Banner from '../components/Banner.jsx';
import { Row, SkuCard, WideCard } from '../components/Shop.jsx';
import { PRODUCTS, SKUS, byId, skuOf } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';
import { HowTo } from './sections.jsx';

const CATS = [
  ['Milk tea', '/products/kara', 'kara'], ['Kulfi tea', '/products/tension', 'tension'], ['Coffee', '/products?cat=coffee', 'fu'],
  ['Orange drink', '/products/c-orange', 'c-orange'], ['Mango drink', '/products/c-mango', 'c-mango'], ['1 kg packs', '/products?cat=bulk', 'kara-1kg'],
];
const PICKS = ['tension-14', 'kara-14', 'fu-14', 'c-orange-10'];
const BRANDS = [['tension', 'Tension'], ['kara', 'Kara'], ['fu', 'Fu'], ['c-orange', 'C']];
const sachets = (...cats) => SKUS.filter(({ p, s }) => cats.includes(p.cat) && !s.bulk);

export default function Home() {
  useReveal([]);
  return (
    <div className="sh-home">
      <Banner />

      <section className="sh-sec" id="categories">
        <div className="cl-wrap">
          <h2 className="sh-title">Featured categories</h2>
          <div className="sh-cats">
            {CATS.map(([t, to, img]) => <Link key={t} to={to}><span><img src={`/img/${img}.webp`} alt="" loading="lazy" /></span>{t}</Link>)}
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

      <section className="sh-sec" id="bulk">
        <div className="cl-wrap">
          <header className="sh-head"><h2>1 kg packs</h2><span><Link to="/products?cat=bulk">View all</Link></span></header>
          <div className="sh-wides">{SKUS.filter(({ s }) => s.bulk).map((k) => <WideCard key={k.key} sku={k} />)}</div>
        </div>
      </section>

      <Row title="Coffee and fruit drinks" to="/products">{sachets('coffee', 'drink').map((k) => <SkuCard key={k.key} sku={k} />)}</Row>

      <section className="sh-sec" id="wholesale">
        <div className="cl-wrap">
          <div className="sh-strip">
            <div><h2>Sell Affan in your shop or stall</h2><p>Dealer prices on all {PRODUCTS.length} products and on 1 kg bags.</p></div>
            <Link to="/wholesale" className="cl-btn">Become a dealer</Link>
          </div>
        </div>
      </section>

      <HowTo />
    </div>
  );
}
