import Section from '../components/Section.jsx';
import { journey } from '../data/journey.js';

export default function Journey() {
  return (
    <Section id="journey" title="My Development Journey" intro="How one step led to the next. Several of them are still going on side by side.">
      <ol className="grid gap-x-12 md:grid-flow-col md:grid-cols-2 md:grid-rows-4">
        {journey.map((step, index) => (
          <li key={step.title} className="relative pb-9 pl-10">
            <span
              aria-hidden="true"
              className={`absolute top-2 left-[0.4375rem] w-0.5 bg-line ${index === journey.length - 1 ? 'h-0' : index === 3 ? 'bottom-0 md:h-0' : 'bottom-0'}`}
            />
            <span
              aria-hidden="true"
              className={`absolute top-2 left-0 size-4 rounded-full border-2 ${step.current ? 'border-violet bg-violet' : 'border-blue bg-ink'}`}
            />
            <h3 className="text-xl font-medium">
              {step.title}
              {step.date && <span className="ml-3 font-sans text-base font-normal text-muted">{step.date}</span>}
              {step.current && <span className="ml-3 font-sans text-base font-normal text-violet">Now</span>}
            </h3>
            <p className="mt-1.5 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
