import PageHero from '../components/PageHero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { SectionHead } from '../components/Blocks.jsx';
import { Box, Coin, Store, Truck } from '../components/Icons.jsx';
import { SKUS } from '../data/products.js';
import useReveal from '../hooks/useReveal.js';

const BENEFITS = [
  { Icon: Coin, t: 'Dealer pricing', d: 'Special prices on sachets and 1 kg packs for registered dealers.', bg: '#FBE7E9', c: 'var(--red)' },
  { Icon: Box, t: '1 kg wholesale packs', d: 'Kara Milk Tea and Fu Coffee in 1 kg packs — about 50 to 83 cups each.', bg: 'var(--orange-soft)', c: '#C26A16' },
  { Icon: Store, t: 'Fast-moving sachets', d: '12 g, 14 g and 20 g sachets that sell at every counter.', bg: 'var(--teal-soft)', c: 'var(--teal)' },
  { Icon: Truck, t: 'Delivery to your shop', d: 'We deliver stock to your shop — just tell us your area.', bg: '#E8EEF4', c: 'var(--navy)' },
];
const STEPS = [
  ['Send an enquiry', 'Fill in the form with your shop, area and monthly quantity.'],
  ['We call you', 'Our team calls to share dealer prices and answer questions.'],
  ['Start selling', 'Place your first order and we deliver to your shop.'],
];

export default function Wholesale() {
  useReveal([]);
  return (
    <>
      <PageHero title="Wholesale & dealers" sub="Sell Affan premixes in your tea stall, shop, office or restaurant." crumbs={[['Wholesale']]} />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Why sell Affan" title="Good for your customers, good for your business" center />
          <div className="grid g4">
            {BENEFITS.map(({ Icon, t, d, bg, c }) => <div className="card reveal" key={t}><div className="icon-box" style={{ background: bg, color: c }}><Icon size={24} /></div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="For shops" title="Wholesale packs" link={['All products', '/shop']} />
          <div className="pill-grid">
            {SKUS.filter((x) => x.s.bulk).map((x) => <ProductCard key={x.key} p={x.p} s={x.s} />)}
          </div>
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div className="reveal">
            <div className="eyebrow">How it works</div>
            <h2 style={{ fontSize: 'clamp(26px,3vw,36px)', marginBottom: 24 }}>Become a dealer in three steps</h2>
            <div style={{ display: 'grid', gap: 18 }}>
              {STEPS.map(([t, d], i) => (
                <div key={t} style={{ display: 'flex', gap: 16 }}>
                  <div className="step-n" style={{ margin: 0, flex: 'none' }}>{i + 1}</div>
                  <div><h3 style={{ fontSize: 18 }}>{t}</h3><p style={{ color: 'var(--muted)', marginTop: 4 }}>{d}</p></div>
                </div>
              ))}
            </div>
          </div>
          <EnquiryForm dealer />
        </div>
      </section>
    </>
  );
}
