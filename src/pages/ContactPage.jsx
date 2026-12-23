import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { Contact, Faq } from './sections.jsx';

export default function ContactPage() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="Contact us" sub="Questions about our products, a dealership or an order? We are happy to help." />
      <Contact />
      <Faq />
    </div>
  );
}
