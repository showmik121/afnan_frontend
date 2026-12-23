import { Link } from 'react-router-dom';

export default function PageHead({ title, sub }) {
  return (
    <section className="ph">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="ph-crumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>{title}</span></nav>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      <div className="zs-scallop" aria-hidden="true" />
    </section>
  );
}
