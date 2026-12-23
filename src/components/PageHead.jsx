import { Link } from 'react-router-dom';

export default function PageHead({ title, sub, crumb = true, long }) {
  return (
    <section className={`ph${long ? ' ph-long' : ''}`}>
      <div className="wrap">
        {crumb && <nav aria-label="Breadcrumb" className="ph-crumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>{title}</span></nav>}
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      <div className="zs-scallop" aria-hidden="true" />
    </section>
  );
}
