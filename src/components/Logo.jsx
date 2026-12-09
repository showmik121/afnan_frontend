import { Link } from 'react-router-dom';

export function LogoMark({ size = 40 }) {
  return (
    <svg className="logo-svg" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#1E5B2A" />
      <path d="M9.5 19h18v4.5a8.5 8.5 0 0 1-8.5 8.5h-1a8.5 8.5 0 0 1-8.5-8.5z" fill="#fff" />
      <path d="M27.5 21h1.8a3.2 3.2 0 0 1 0 6.4H26.6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M19.6 16.4c-3.2-2.9-.6-7.6 4.6-8.9.6 4.4-1.2 7.8-4.6 8.9z" fill="#9CCB7A" />
      <path d="M14.4 16c-1.3-1.4.4-2.6.1-4.3" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ dark = false }) {
  return (
    <Link to="/" className="logo" aria-label="Affan Food & Beverage, home">
      <LogoMark />
      <span className="lw" style={dark ? { color: '#fff' } : undefined}>
        AFFAN
        <small style={dark ? { color: 'rgba(255,255,255,.55)' } : undefined}>FOOD &amp; BEVERAGE</small>
      </span>
    </Link>
  );
}
