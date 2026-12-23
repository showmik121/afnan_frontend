import useReveal from '../hooks/useReveal.js';
import { About as AboutSection } from './sections.jsx';

export default function About() {
  useReveal([]);
  return (
    <div className="page">
      <AboutSection />
    </div>
  );
}
