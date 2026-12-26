import Section from '../components/Section.jsx';
import { about } from '../data/profile.js';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="max-w-2xl">
          <p className="font-display text-2xl leading-snug md:text-3xl">{about.lead}</p>
          <div className="mt-6 space-y-4 text-lg text-muted">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <aside aria-labelledby="exploring-now" className="self-start rounded-xl bg-panel p-6">
          <h3 id="exploring-now" className="text-xl font-medium text-violet">
            What I’m Currently Exploring
          </h3>
          <p className="mt-1 text-base text-muted">Still learning, not finished work.</p>
          <ul className="mt-4 divide-y divide-line">
            {about.exploringNow.map((topic) => (
              <li key={topic} className="py-2.5">
                {topic}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
