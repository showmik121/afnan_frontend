import { Link } from 'react-router-dom';

// Standard inner-page banner with breadcrumbs.
// crumbs: [['Label', '/path'], ['Current page']]
export default function PageHero({ title, sub, crumbs = [], children }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map(([label, to]) => (
            <span key={label}>
              <span aria-hidden="true">/ </span>
              {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
        {children}
      </div>
    </section>
  );
}
