import useReveal from '../hooks/useReveal.js';
import { PRODUCTS } from '../data/products.js';
import { Products, HowTo } from './sections.jsx';

function ProductsHero() {
  const shots = PRODUCTS.filter((p) => p.scene);
  return (
    <section className="ph ph-prod">
      <div className="wrap ph-prod-in">
        <div className="ph-prod-copy">
          <span className="ph-prod-eyebrow">Our products</span>
          <h1>Five premixes. <span>One honest label.</span></h1>
          <p>Pick a product to see what is inside, how to make it and the pack sizes.</p>
          <ul className="ph-prod-stats">
            <li><b>5</b> products</li>
            <li><b>3</b> categories</li>
            <li><b>30 sec</b> to make</li>
          </ul>
        </div>
        <ul className="ph-prod-shots" aria-hidden="true">
          {shots.map((p) => (
            <li key={p.id}><img src={p.scene} alt="" loading="lazy" /></li>
          ))}
        </ul>
      </div>
      <div className="zs-scallop" aria-hidden="true" />
    </section>
  );
}

export default function ProductsPage() {
  useReveal([]);
  return (
    <div className="page">
      <ProductsHero />
      <Products />
      <HowTo />
    </div>
  );
}
