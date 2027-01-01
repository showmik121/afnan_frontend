import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const SLIDES = [
  { id: 'all', h: 'A happy cup in 30 seconds', p: 'Tea, coffee and fruit drinks in single sachets.', to: '/products', cta: 'Shop all products', packs: ['c-orange', 'kara', 'tension', 'fu', 'c-mango'] },
  { id: 'kulfi', h: 'Kulfi, in a cup of tea', p: 'Full-cream milk, strong tea and cardamom.', to: '/products/tension', cta: 'Shop Tension', photo: '/img/scene-tension-2.webp' },
  { id: 'fruit', h: 'Orange or mango?', p: 'Fruit drinks with chia seeds and isabgol.', to: '/products?cat=drink', cta: 'Shop fruit drinks', packs: ['c-orange', 'c-mango'] },
];
const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

export default function Banner() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(() => !calm());
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (!auto || hold) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, [auto, hold]);

  return (
    <section className="cl-wrap sh-hero" id="home">
      <div className="sh-ban" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
        {SLIDES.map((s, k) => {
          const T = k === 0 ? 'h1' : 'h2';
          return (
            <div key={s.id} className={`sh-slide ${s.id}${k === i ? ' on' : ''}`} {...(k === i ? {} : { inert: '', 'aria-hidden': true })}>
              <div className="sh-slide-tx"><T>{s.h}</T><p>{s.p}</p><Link to={s.to} className="cl-btn">{s.cta}</Link></div>
              {s.photo
                ? <img className="sh-slide-ph" src={s.photo} alt="" />
                : <div className="sh-fan" data-n={s.packs.length}>{s.packs.map((f) => <img key={f} src={`/img/${f}.webp`} alt="" />)}</div>}
            </div>
          );
        })}
        <div className="sh-dots">
          {SLIDES.map((s, k) => <button key={s.id} type="button" aria-label={`Show banner ${k + 1}: ${s.h}`} aria-pressed={k === i} onClick={() => { setAuto(false); setI(k); }} />)}
        </div>
      </div>
      <Link to="/wholesale" className="sh-side">
        <img src="/img/wholesale-1kg.webp" alt="Kara and Fu 1 kg bags" />
        <span><b>1 kg bags for shops</b>Ask for dealer prices</span>
      </Link>
    </section>
  );
}
