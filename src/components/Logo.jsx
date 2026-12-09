import { Link } from 'react-router-dom';

export default function Logo({ light = false, className = 'brand' }) {
  return (
    <Link to="/" className={className} aria-label="Affan Food & Beverage, home">
      <img
        src={light ? '/brand/logo-horizontal-light.webp' : '/brand/logo-horizontal.webp'}
        alt="Affan Food & Beverage"
        className={light ? 'flogo' : undefined}
      />
    </Link>
  );
}
