import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import { PRODUCTS, tk } from '../data/products.js';

const by = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

function Words({ id, children }) {
  const p = by[id];
  return (
    <div className="nv-words">
      <h3><Link to={`/products/${id}`}>{p.name}</Link></h3>
      <p className="nv-bn" lang="bn">{p.bn}</p>
      <p>{children}</p>
      <p className="nv-price">From {tk(Math.min(...p.sizes.map((z) => z.price)))}. <Link to={`/products/${id}`}>See the pack</Link></p>
    </div>
  );
}

// Each product gets its own composition rather than a repeated card.
function Range() {
  return (
    <section className="nv-range" id="products" aria-label="Our products">
      <div className="nv-tension">
        <img src="/img/scene-tension-2.webp" alt="Three Tension Kulfi Tea sachets with milk splashing behind them" width="864" height="1152" loading="lazy" />
        <Words id="tension">Milk tea that tastes of kulfi. Full-cream milk, strong tea and a little cardamom.</Words>
      </div>

      <div className="nv-kara">
        <Words id="kara">The strong, milky cup you get at a tong stall. In sachets for home, and a 1 kg bag if you run the stall.</Words>
        <div className="nv-stand">
          <img className="nv-turn" src="/img/kara-1kg.webp" alt="Kara Milk Tea 1 kg bag" width="610" height="1180" loading="lazy" />
          <img className="nv-turn b" src="/img/kara.webp" alt="Kara Milk Tea sachet" width="300" height="1159" loading="lazy" />
        </div>
      </div>

      <div className="nv-fu">
        <div className="nv-lay">
          <img className="nv-turn" src="/img/fu.webp" alt="Fu Coffee 3 in 1 sachet" width="300" height="1159" loading="lazy" />
          <img className="bean one" src="/img/g-bean-3a.webp" alt="" loading="lazy" />
          <img className="bean two" src="/img/g-bean-1.webp" alt="" loading="lazy" />
          <img className="bean three" src="/img/g-bean-3b.webp" alt="" loading="lazy" />
        </div>
        <Words id="fu">Coffee, creamer and sugar in one sachet. Or as the pack puts it, <span lang="bn">একের ভিতরে তিন</span>.</Words>
      </div>

      <div className="nv-fruit">
        <div>
          <img src="/img/scene-c-orange.webp" alt="C Orange sachet with cut oranges" width="864" height="1152" loading="lazy" />
          <Words id="c-orange">Orange with chia seeds and isabgol.</Words>
        </div>
        <div>
          <img src="/img/scene-c-mango.webp" alt="C Mango sachet with ripe mango" width="864" height="1152" loading="lazy" />
          <Words id="c-mango">The same drink, made with mango.</Words>
        </div>
      </div>
    </section>
  );
}

function How() {
  return (
    <section className="nv-how" id="how">
      <img src="/img/mission-mug.webp" alt="Two hands around a warm mug" width="832" height="1247" loading="lazy" />
      <div>
        <h2>Tear it open, tip it in a cup, add hot water and stir.</h2>
        <p>80&nbsp;ml of water for a 12&nbsp;g sachet, 90&nbsp;ml for 14&nbsp;g, 150&nbsp;ml for 20&nbsp;g. Orange and mango are 10&nbsp;g and take 200 ml.</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="nv-about" id="about">
      <img src="/img/factory.webp" alt="The Affan factory beside the road in Tengra, Sreepur, seen from above" width="1344" height="756" loading="lazy" />
      <div>
        <h2>We mix and pack everything in Tengra, Sreepur.</h2>
        <p>Affan Food &amp; Beverage started with milk tea in 2018. The coffee and the fruit drinks came later, but they all still leave from the same building.</p>
        <p><Link to="/about">About the company</Link></p>
      </div>
    </section>
  );
}

function Shops() {
  return (
    <section className="nv-shop" id="wholesale">
      <div>
        <h2>Got a shop, a tong or an office pantry?</h2>
        <p>We sell to dealers. A 1 kg bag of Kara or Fu makes between 50 and 83 cups, depending on the cup.</p>
        <Link to="/wholesale" className="cl-btn">Ask for dealer prices</Link>
      </div>
      <img src="/img/wholesale-1kg.webp" alt="Kara Milk Tea and Fu Coffee 1 kg bags side by side" width="804" height="760" loading="lazy" />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Range />
      <How />
      <About />
      <Shops />
    </>
  );
}
