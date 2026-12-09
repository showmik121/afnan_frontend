import PageHero from '../components/PageHero.jsx';
import { DealerBand, MissionVisionCards, SectionHead } from '../components/Blocks.jsx';
import { Coin, Cup, Shield, Truck } from '../components/Icons.jsx';
import useReveal from '../hooks/useReveal.js';

const GOALS = [
  { Icon: Cup, t: 'The same taste, every cup', d: 'Measured sachets so every cup tastes as good as the last — at home, at the office or at the tong stall.' },
  { Icon: Coin, t: 'Fair prices', d: 'Single-cup sachets everyone can afford, and 1 kg packs that keep costs low for shops.' },
  { Icon: Truck, t: 'Reach every district', d: 'Home delivery across Bangladesh and a growing network of dealers and retailers.' },
  { Icon: Shield, t: 'Honest labelling', d: 'Ingredients in English and Bangla, plus batch number, dates and MRP on every pack.' },
];

export default function MissionVision() {
  useReveal([]);
  return (
    <>
      <PageHero title="Mission & vision" sub="What drives Affan Food & Beverage every day." crumbs={[['About us', '/about'], ['Mission & vision']]} />
      <section className="section"><div className="wrap"><MissionVisionCards /></div></section>
      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="How we get there" title="Our commitments" center />
          <div className="grid g4">
            {GOALS.map(({ Icon, t, d }, i) => (
              <div className="card reveal" key={t}>
                <div className="icon-box" style={{ background: ['#FBE7E9', 'var(--orange-soft)', 'var(--teal-soft)', '#E8EEF4'][i], color: ['var(--red)', '#C26A16', 'var(--teal)', 'var(--navy)'][i] }}><Icon size={24} /></div>
                <h3>{t}</h3><p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section"><div className="wrap"><DealerBand /></div></section>
    </>
  );
}
