import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { Wholesale } from './sections.jsx';

export default function WholesalePage() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="Wholesale & dealers" sub="Dealer prices on sachets and on 1 kg packs, delivered to your shop." />
      <Wholesale />
    </div>
  );
}
