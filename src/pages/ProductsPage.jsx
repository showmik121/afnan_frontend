import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { Products, HowTo } from './sections.jsx';

export default function ProductsPage() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="Our products" sub="Tea, coffee and fruit drinks in a sachet. Every detail on the label." />
      <Products />
      <HowTo />
    </div>
  );
}
