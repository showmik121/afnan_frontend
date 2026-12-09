import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Toast from './components/Toast.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import MissionVision from './pages/MissionVision.jsx';
import Quality from './pages/Quality.jsx';
import Brands from './pages/Brands.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderSuccess from './pages/OrderSuccess.jsx';
import Wholesale from './pages/Wholesale.jsx';
import Contact from './pages/Contact.jsx';
import Faq from './pages/Faq.jsx';
import NotFound from './pages/NotFound.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  const { pathname, hash } = useLocation();
  useReveal([pathname]);
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/mission-vision" element={<MissionVision />} />
          <Route path="/about/quality" element={<Quality />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:filter" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/product/:id/:size" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:orderNo" element={<OrderSuccess />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
    </>
  );
}
