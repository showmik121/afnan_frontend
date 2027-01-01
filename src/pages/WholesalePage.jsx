import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { Wholesale } from './sections.jsx';

export default function WholesalePage() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="Sell Affan in your shop, stall or office" sub="Dealer prices on sachets and on 1 kg packs, delivered to your shop." crumb={false} long />
      <Wholesale hideHead />
    </div>
  );
}
