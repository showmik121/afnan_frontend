import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap page-top" style={{ textAlign: 'center', paddingBottom: 120 }}>
      <div className="disp" style={{ fontSize: 'clamp(90px,18vw,200px)', fontWeight: 900, lineHeight: 1, color: 'var(--deep)', letterSpacing: '-.05em' }}>404</div>
      <h1 className="disp" style={{ fontSize: 32, margin: '10px 0' }}>This cup is empty.</h1>
      <p style={{ color: 'var(--muted)', margin: '0 0 28px' }}>The page you're looking for doesn't exist.</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-dark">Back to home</Link>
        <Link to="/shop" className="btn btn-ghost">Shop premixes</Link>
      </div>
    </div>
  );
}
