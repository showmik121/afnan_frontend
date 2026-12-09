import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { ArrowRight, Plus } from '../components/Icons.jsx';
import { DELIVERY, FREE_DELIVERY_AT, tk } from '../data/products.js';

const GROUPS = [
  {
    id: 'products', title: 'Products & how to make',
    items: [
      ['How much water do I add?', 'Tea and coffee premixes: 80 ml of water for a 12 g sachet, 90 ml for 14 g and 150 ml for 20 g. C Orange and C Mango: one 10 g sachet with 200 ml of hot water. Stir well.'],
      ['What is in each premix?', 'Every pack lists its full ingredients in English and Bangla. You can also read them on each product page.'],
      ['Where are your products made?', 'All Affan premixes are manufactured, packed and marketed by Affan Food & Beverage in Tengra, Sreepur, Gazipur.'],
      ['How do I check the expiry date?', 'The batch number, manufacturing date, expiry date and MRP are printed on every pack.'],
    ],
  },
  {
    id: 'delivery', title: 'Orders & delivery',
    items: [
      ['How do I place an order?', 'Add products to your cart, go to checkout and enter your delivery details. We call you to confirm before we ship.'],
      ['How long does delivery take?', `${DELIVERY.in.label}: ${DELIVERY.in.eta}. ${DELIVERY.out.label}: ${DELIVERY.out.eta}.`],
      ['How much is delivery?', `${DELIVERY.in.label} ${tk(DELIVERY.in.fee)}, ${DELIVERY.out.label} ${tk(DELIVERY.out.fee)}. Orders of ${tk(FREE_DELIVERY_AT)} or more get free delivery.`],
    ],
  },
  {
    id: 'payment', title: 'Payment',
    items: [
      ['Which payment methods do you accept?', 'Cash on delivery, bKash and Nagad.'],
      ['How do I pay with bKash or Nagad?', 'Choose bKash or Nagad at checkout, send the total to our merchant number shown there, then enter your number and the transaction ID.'],
    ],
  },
  {
    id: 'wholesale', title: 'Wholesale',
    items: [
      ['Can I buy in bulk for my shop?', 'Yes. Kara Milk Tea and Fu Coffee come in 1 kg packs, and dealers get special prices on sachets too.'],
      ['How do I become a dealer?', 'Send a dealer enquiry from the Wholesale page. Our team will call you with prices.'],
    ],
  },
];

export default function Faq() {
  return (
    <>
      <PageHero title="Frequently asked questions" sub="Everything about our products, delivery and payment." crumbs={[['FAQ']]} />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="tabs" style={{ marginBottom: 32 }}>
            {GROUPS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}
          </div>
          {GROUPS.map((g) => (
            <div key={g.id} id={g.id} className="faq" style={{ marginBottom: 36, scrollMarginTop: 110 }}>
              <h2 style={{ fontSize: 22, marginBottom: 14 }}>{g.title}</h2>
              {g.items.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18} /></summary><p>{a}</p></details>)}
            </div>
          ))}
          <div className="panel" style={{ textAlign: 'center' }}>
            <h2 style={{ justifyContent: 'center' }}>Still have a question?</h2>
            <p style={{ color: 'var(--muted)', marginBottom: 18 }}>Send us a message and we'll get back to you.</p>
            <Link to="/contact" className="btn btn-primary">Contact us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
