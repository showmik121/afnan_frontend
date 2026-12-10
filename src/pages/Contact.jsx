import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { SectionHead } from '../components/Blocks.jsx';
import { ArrowRight, Chat, Clock, Mail, Phone, Pin, Plus } from '../components/Icons.jsx';
import { COMPANY, DELIVERY, FREE_DELIVERY_AT, tk } from '../data/products.js';

const CARDS = [
  { Icon: Pin, t: 'Visit us', lines: [COMPANY.name, COMPANY.address, COMPANY.addressBn], bg: '#FBE7E9', c: 'var(--red)' },
  { Icon: Phone, t: 'Call or WhatsApp', lines: [COMPANY.phone, `WhatsApp: ${COMPANY.whatsapp}`, COMPANY.hours], bg: 'var(--teal-soft)', c: 'var(--teal)' },
  { Icon: Mail, t: 'Email us', lines: [COMPANY.email, 'We reply within one working day'], bg: 'var(--orange-soft)', c: '#C26A16' },
];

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
      ['How do I become a dealer?', 'Send a dealer enquiry from the Wholesale section on the About page. Our team will call you with prices.'],
    ],
  },
];

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" sub="Questions about an order, our products or wholesale? We're happy to help." crumbs={[['Contact']]} />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="grid g3" style={{ marginBottom: 32 }}>
            {CARDS.map(({ Icon, t, lines, bg, c }) => (
              <div className="card" key={t}>
                <div className="icon-box" style={{ background: bg, color: c }}><Icon size={24} /></div>
                <h3>{t}</h3>
                {lines.map((l, i) => <p key={l} className={i === 2 && t === 'Visit us' ? 'bn' : undefined}>{l}</p>)}
              </div>
            ))}
          </div>
          <div className="co">
            <EnquiryForm />
            <aside style={{ display: 'grid', gap: 16 }}>
              <div className="panel" style={{ background: 'var(--navy)', color: '#fff', border: 0 }}>
                <h2 style={{ color: '#fff' }}>Want to sell Affan?</h2>
                <p style={{ color: 'rgba(255,255,255,.78)', marginBottom: 18 }}>Get dealer prices on sachets and 1 kg packs for your shop.</p>
                <Link to="/about#wholesale" className="btn btn-primary">Become a dealer <ArrowRight size={16} /></Link>
              </div>
              <div className="panel" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span className="icon-box" style={{ margin: 0, background: 'var(--cream)', color: 'var(--navy)' }}><Clock size={22} /></span>
                <div><b style={{ color: 'var(--navy)' }}>Office hours</b><div style={{ color: 'var(--muted)', fontSize: 14 }}>{COMPANY.hours}</div></div>
                <span className="icon-box" style={{ margin: '0 0 0 auto', background: 'var(--cream)', color: 'var(--teal)' }}><Chat size={22} /></span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section alt" id="faq" style={{ scrollMarginTop: 90 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" center />
          <div className="tabs" style={{ marginBottom: 32 }}>
            {GROUPS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}
          </div>
          {GROUPS.map((g) => (
            <div key={g.id} id={g.id} className="faq" style={{ marginBottom: 36, scrollMarginTop: 110 }}>
              <h2 style={{ fontSize: 22, marginBottom: 14 }}>{g.title}</h2>
              {g.items.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18} /></summary><p>{a}</p></details>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
