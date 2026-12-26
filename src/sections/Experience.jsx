import Section from '../components/Section.jsx';
import { experience } from '../data/experience.js';

export default function Experience() {
  return (
    <Section id="experience" title="Experience and activities">
      <ol className="border-l-2 border-line">
        {experience.map((item) => (
          <li key={item.title} className="relative pb-12 pl-8 last:pb-0 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8 md:pl-10">
            <span aria-hidden="true" className="absolute top-2 -left-[0.5625rem] size-4 rounded-full border-2 border-blue bg-ink" />
            <p className="text-muted">{item.duration ?? item.kind}</p>
            <div>
              <h3 className="text-2xl font-medium">{item.title}</h3>
              {item.organisation && <p className="mt-1">{item.organisation}</p>}
              <p className="mt-2 text-lg text-muted">{item.summary}</p>
              {item.activities?.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                  {item.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              )}
              {item.skills?.length > 0 && <p className="mt-3 text-muted">Skills gained: {item.skills.join(', ')}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
