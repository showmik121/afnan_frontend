import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { Mission } from './sections.jsx';

export default function MissionPage() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="What drives us" sub="Where we are going, and the promises we keep on the way." crumb={false} long />
      <Mission hideHead />
    </div>
  );
}
