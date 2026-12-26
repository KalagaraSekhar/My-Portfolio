import { ArrowUpRight, Trophy } from 'lucide-react';
import Section from '../components/Section.jsx';
import { achievements, certificationGroups, certifications } from '../data/credentials.js';

const shown = certifications.filter((item) => item.confirmed);

function CheckLink({ href, children, name }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 font-medium text-blue hover:underline"
    >
      {children}
      <span className="sr-only">
        {' '}
        for {name} (opens in a new tab)
      </span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export default function Achievements() {
  return (
    <Section id="achievements" title="Certifications and achievements">
      <h3 className="mb-4 text-2xl font-medium">Achievements</h3>
      <ul className="grid gap-4 md:grid-cols-2">
        {achievements.map((item) => (
          <li key={item.event} className="flex gap-5 rounded-xl bg-blue-deep p-6 sm:p-8">
            <Trophy size={32} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0" />
            <div>
              <p className="font-display text-2xl leading-tight font-semibold md:text-3xl">{item.result}</p>
              <p className="mt-3 text-lg">{item.event}</p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 mb-4 text-2xl font-medium">Certifications</h3>
      <ul className="grid gap-4 md:grid-cols-2">
        {shown.map((item) => (
          <li key={item.name} className="flex flex-col rounded-xl border border-line bg-panel p-6">
            <h4 className="font-display text-xl leading-snug font-medium">{item.name}</h4>
            {item.issuer && <p className="mt-1 text-muted">{item.issuer}</p>}
            <p className="mt-4 flex-1">
              {item.date}
              {item.note && <span className="block text-base text-muted">{item.note}</span>}
            </p>
            {item.verifyUrl && (
              <p className="mt-3">
                <CheckLink href={item.verifyUrl} name={item.name}>
                  Verify credential
                </CheckLink>
              </p>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {certificationGroups.map((group) => (
          <div key={group.title} className="flex flex-col rounded-xl border border-line p-6">
            <h4 className="font-display text-xl font-medium">{group.title}</h4>
            <p className="text-muted">{group.issuer}</p>
            <ul className="mt-4 flex-1 divide-y divide-line">
              {group.items.map((item) => (
                <li key={item.name} className="flex flex-wrap justify-between gap-x-6 py-2.5">
                  {item.name}
                  {item.date && <span className="text-muted">{item.date}</span>}
                </li>
              ))}
            </ul>
            {group.fileUrl && (
              <p className="mt-3">
                <CheckLink href={group.fileUrl} name={group.title}>
                  View certificates
                </CheckLink>
              </p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
