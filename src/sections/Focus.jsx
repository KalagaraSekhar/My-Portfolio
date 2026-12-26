import Section from '../components/Section.jsx';
import { focusAreas } from '../data/focus.js';

export default function Focus() {
  return (
    <Section id="focus" title="What I Focus On" intro="The areas I am studying and building in. They are where I put my time, not areas I claim to have mastered.">
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {focusAreas.map((area, index) => (
          <li
            key={area.id}
            className={`rounded-xl border border-line bg-panel p-6 sm:p-7 ${index < 2 ? 'lg:col-span-3' : index === focusAreas.length - 1 ? 'md:col-span-2' : 'lg:col-span-2'}`}
          >
            <h3 className={`font-medium ${index < 2 ? 'text-2xl md:text-3xl' : 'text-2xl'}`}>{area.title}</h3>
            <ul className="mt-4 space-y-2 text-muted">
              {area.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-blue" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
