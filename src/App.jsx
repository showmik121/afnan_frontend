import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import MissionPage from './pages/MissionPage.jsx';
import WholesalePage from './pages/WholesalePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import Quality from './pages/Quality.jsx';
import NotFound from './pages/NotFound.jsx';

// Loaded on demand, so visitors never download the admin code.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

// Old URLs now point at the matching page.
const MOVED = {
  '/shop': '/products', '/certificates': '/quality', '/licenses': '/quality', '/brands': '/products', '/faq': '/contact#faq',
  '/cart': '/', '/checkout': '/',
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

  // The admin area has its own layout: no public header or footer.
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return (
      <Suspense fallback={<p role="status">Loading…</p>}>
        <Routes><Route path="/admin/*" element={<AdminApp />} /></Routes>
      </Suspense>
    );
  }

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/mission" element={<MissionPage />} />
          <Route path="/wholesale" element={<WholesalePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/quality" element={<Quality />} />
          {Object.entries(MOVED).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
          <Route path="/shop/*" element={<Navigate to="/products" replace />} />
          <Route path="/product/*" element={<Navigate to="/products" replace />} />
          <Route path="/order/*" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
