import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { Products, HowTo } from './sections.jsx';

export default function ProductsPage() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="Five premixes. Every detail on the label." sub="Choose a product to see what is inside, how to make it and the pack sizes." crumb={false} long />
      <Products hideHead />
      <HowTo />
    </div>
  );
}
