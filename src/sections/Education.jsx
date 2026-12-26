import Section from '../components/Section.jsx';
import { education } from '../data/profile.js';

const rows = [
  ['Department', education.department],
  ['Specialization', education.specialization],
  ['Years', education.timeline],
  ['CGPA', education.cgpa],
].filter(([, value]) => value);

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-8 rounded-xl border border-line bg-panel p-6 sm:p-10 md:grid-cols-2 md:gap-12">
        <div>
          <h3 className="text-4xl font-semibold">{education.institution}</h3>
          <p className="mt-3 text-xl text-muted">{education.degree}</p>
        </div>
        <dl className="space-y-5">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-base text-muted">{label}</dt>
              <dd className="text-lg">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
