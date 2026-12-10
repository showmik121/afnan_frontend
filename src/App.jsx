import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

// Old multi-page URLs now point at the matching section of the one-page site.
const MOVED = {
  '/about': '/#story', '/shop': '/#products', '/brands': '/#products', '/wholesale': '/#wholesale',
  '/contact': '/#contact', '/faq': '/#faq', '/cart': '/', '/checkout': '/',
};

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) { el.scrollIntoView(); return; }
    }
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {Object.entries(MOVED).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
          <Route path="/shop/*" element={<Navigate to="/#products" replace />} />
          <Route path="/product/*" element={<Navigate to="/#products" replace />} />
          <Route path="/order/*" element={<Navigate to="/" replace />} />
          <Route path="/about/*" element={<Navigate to="/#story" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
