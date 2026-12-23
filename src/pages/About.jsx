import PageHead from '../components/PageHead.jsx';
import useReveal from '../hooks/useReveal.js';
import { About as AboutSection } from './sections.jsx';

export default function About() {
  useReveal([]);
  return (
    <div className="page">
      <PageHead title="About us" sub="Who we are, what we make and the people behind Affan." />
      <AboutSection />
    </div>
  );
}
