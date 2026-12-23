import useReveal from '../hooks/useReveal.js';
import { Products, HowTo } from './sections.jsx';

export default function ProductsPage() {
  useReveal([]);
  return (
    <div className="page">
      <Products h1 />
      <HowTo />
    </div>
  );
}
