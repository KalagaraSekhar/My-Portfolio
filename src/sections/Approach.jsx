import Section from '../components/Section.jsx';
import { approach } from '../data/approach.js';

export default function Approach() {
  return (
    <Section id="approach" title="How I Approach Problems">
      <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {approach.map((step, index) => (
          <li key={step.title} className="relative lg:pr-8">
            {index < approach.length - 1 && <span aria-hidden="true" className="absolute top-5 right-0 left-10 hidden h-0.5 bg-line lg:block" />}
            <span
              aria-hidden="true"
              className="relative flex size-10 items-center justify-center rounded-full bg-raised font-display text-lg font-medium text-blue"
            >
              {index + 1}
            </span>
            <h3 className="mt-5 text-xl font-medium">{step.title}</h3>
            <p className="mt-2 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
