import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ textAlign: 'center', maxWidth: 640 }}>
        <img src="/brand/logo-badge.webp" alt="" style={{ width: 120, margin: '0 auto 16px' }} />
        <div style={{ fontFamily: 'var(--head)', fontWeight: 700, fontSize: 'clamp(72px,14vw,140px)', lineHeight: 1, color: 'var(--red)' }}>404</div>
        <h1 style={{ fontSize: 30, margin: '8px 0' }}>This cup is empty.</h1>
        <p style={{ color: 'var(--muted)', marginBottom: 24 }}>The page you're looking for doesn't exist or has moved.</p>
        <div className="cta-row" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">Back to home</Link>
          <a href="/#products" className="btn btn-outline">See our products</a>
        </div>
      </div>
    </section>
  );
}
