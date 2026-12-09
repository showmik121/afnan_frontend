import { Coin, Cup, Label, Shield } from '../components/Icons.jsx';
import { MissionVision } from './Home.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';
import useTheme from '../hooks/useTheme.js';
import useReveal from '../hooks/useReveal.js';

const LINEUP = [
  { left: '6%', rot: -12, bottom: -50 }, { left: '24%', rot: -5, bottom: -20 }, { left: '41%', rot: 2, bottom: -10 },
  { left: '58%', rot: 8, bottom: -26 }, { left: '74%', rot: 14, bottom: -50 },
];
const VALUES = [
  { title: 'Quality', text: 'Careful mixing and clean ingredients, so every sachet tastes the same.', bg: '#DDEBCB', c: '#1E5B2A', Icon: Shield },
  { title: 'Taste', text: 'Flavours made for Bangladeshi taste: strong, milky and sweet.', bg: '#F3D9D3', c: '#8E1520', Icon: Cup },
  { title: 'Affordable', text: 'Small sachets for everyone, 1 kg packs for shops that serve hundreds.', bg: '#FFE2BF', c: '#A44A00', Icon: Coin },
  { title: 'Trust', text: 'Clear labels with ingredients, batch number and dates on every pack.', bg: '#ECEAE4', c: '#2B2F33', Icon: Label },
];

export default function About() {
  useTheme(PRODUCTS[0]);
  useReveal([]);
  return (
    <>
      <div className="wrap page-top">
        <div className="ab-hero"><div className="eyebrow">Our story</div><h1>A good cup should be easy. We make it easy.</h1></div>
        <div className="ab-split">
          <div>
            <p>Affan Food &amp; Beverage is a tea, coffee and drink premix maker from Tengra, Sreepur, Gazipur. We blend milk, tea, coffee and flavour into one sachet, so anyone can make a creamy, consistent cup with just water.</p>
            <p>From home-style <b>Kara</b> milk tea to <b>Tension</b> kulfi tea, <b>Fu</b> 3-in-1 coffee and <b>C</b> fruit drinks, every product is made for real life: the morning rush, the office break and the tong stall by the road.</p>
            <p className="bn" style={{ color: 'var(--ink)', fontWeight: 600 }}>শ্রীপুর, গাজীপুর থেকে প্রতিটি ঘরে এক কাপ ভালো চা।</p>
          </div>
          <div className="ab-line" aria-hidden="true">
            {PRODUCTS.map((p, i) => (
              <img key={p.id} src={imgFor(p)} alt="" style={{ left: LINEUP[i].left, bottom: LINEUP[i].bottom, transform: `rotate(${LINEUP[i].rot}deg)` }} />
            ))}
          </div>
        </div>
      </div>

      <section className="sec" id="mission"><div className="wrap"><MissionVision dark /></div></section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head reveal"><div><div className="eyebrow">What we stand for</div><h2>Four promises in every sachet.</h2></div></div>
          <div className="values">
            {VALUES.map(({ title, text, bg, c, Icon }) => (
              <div className="val reveal" key={title}>
                <div className="ic" style={{ background: bg, color: c }}><Icon size={24} /></div>
                <h3>{title}</h3><p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
