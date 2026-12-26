import Section from '../components/Section.jsx';
import { direction } from '../data/direction.js';

export default function Direction() {
  return (
    <Section id="direction" title="Where I’m Heading">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xl">{direction.text}</p>
          <p className="mt-4 text-muted">{direction.note}</p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {direction.areas.map((area) => (
            <li key={area} className="py-3 font-display text-xl">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
