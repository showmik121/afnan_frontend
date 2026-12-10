// Reusable page sections shared by several pages.
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Target } from './Icons.jsx';

export function SectionHead({ eyebrow, title, sub, link, center }) {
  return (
    <div className={`sec-head reveal${center ? ' center' : ''}`}>
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {link && <Link to={link[1]} className="link-arrow">{link[0]} <ArrowRight size={16} /></Link>}
    </div>
  );
}

export function MissionVisionCards() {
  return (
    <div className="grid g2">
      <div className="mv-card reveal" style={{ background: 'var(--navy)', color: '#fff' }}>
        <h3 style={{ color: 'var(--orange)' }}><Target size={20} />Our mission</h3>
        <div>
          <p className="big" style={{ color: '#fff' }}>To bring a rich, consistent and affordable cup of tea and coffee to every home, office and tong stall in Bangladesh.</p>
          <p className="bn" style={{ marginTop: 14 }}>বাংলাদেশের প্রতিটি ঘর, অফিস আর চায়ের দোকানে সাশ্রয়ী দামে প্রতিবার একই স্বাদের চা ও কফি পৌঁছে দেওয়া।</p>
        </div>
      </div>
      <div className="mv-card reveal" style={{ background: 'var(--orange-soft)' }}>
        <h3 style={{ color: 'var(--red)' }}><Eye size={20} />Our vision</h3>
        <div>
          <p className="big" style={{ color: 'var(--navy)' }}>To become Bangladesh's most loved premix brand, trusted for quality and taste in every sachet.</p>
          <p className="bn" style={{ marginTop: 14, color: 'var(--ink)' }}>মান, স্বাদ আর বিশ্বাসে বাংলাদেশের সবচেয়ে প্রিয় প্রিমিক্স ব্র্যান্ড হয়ে ওঠা।</p>
        </div>
      </div>
    </div>
  );
}
