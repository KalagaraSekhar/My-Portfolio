import Section from '../components/Section.jsx';
import { exploring } from '../data/exploring.js';

export default function Exploring() {
  return (
    <Section id="exploring" title="Currently Exploring" intro="These are learning interests, not completed experience.">
      <ul className="border-b border-line">
        {exploring.map((item) => (
          <li key={item.topic} className="grid gap-x-10 gap-y-4 border-t border-line py-6 md:grid-cols-2 lg:grid-cols-[17rem_minmax(0,1fr)_minmax(0,1fr)]">
            <h3 className="text-xl leading-snug font-medium text-violet md:col-span-2 lg:col-span-1">{item.topic}</h3>
            <div>
              <p className="text-base text-muted">Why it interests me</p>
              <p className="mt-0.5">{item.why}</p>
            </div>
            <div>
              <p className="text-base text-muted">What I am learning</p>
              <p className="mt-0.5">{item.learning}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
