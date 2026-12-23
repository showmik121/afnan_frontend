import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { Contact, Faq } from './sections.jsx';

export default function ContactPage() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="Let's talk" sub="Questions about our products, a dealership or an order? We are happy to help." crumb={false} long />
      <Contact hideHead />
      <Faq />
    </div>
  );
}
