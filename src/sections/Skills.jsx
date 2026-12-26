import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Section from '../components/Section.jsx';
import { levels, skillGroups } from '../data/skills.js';

const levelOf = (value) => levels.find((item) => item.level === value);

function Meter({ value }) {
  return (
    <span aria-hidden="true" className="flex gap-1">
      {levels.map((item) => (
        <span key={item.level} className={`h-2 w-4 rounded-sm ${item.level <= value ? 'bg-blue' : 'bg-line'}`} />
      ))}
    </span>
  );
}

function SkillCard({ group }) {
  const [open, setOpen] = useState(false);
  const id = `skills-${group.title.toLowerCase().replace(/\W+/g, '-')}`;
  return (
    <div className="flex flex-col rounded-xl bg-panel p-6">
      <h3 className="text-xl font-medium">{group.title}</h3>
      <ul id={id} className="mt-3 flex-1 divide-y divide-line">
        {group.skills.map((skill) => {
          const level = levelOf(skill.level);
          return (
            <li key={skill.name} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <span className="font-medium">
                  {skill.name}
                  {import.meta.env.DEV && skill.confirm && <span className="ml-2 text-base font-normal text-violet">Confirm this level</span>}
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-base text-muted">{level.name}</span>
                  <Meter value={skill.level} />
                  <span className="sr-only">
                    level {skill.level} of {levels.length}
                  </span>
                </span>
              </div>
              {open && (
                <p className="mt-1.5 text-base text-muted">
                  {level.meaning}
                  {skill.evidence && <span className="block text-text">{skill.evidence}</span>}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="mt-3 inline-flex min-h-11 items-center gap-2 self-start font-medium text-blue hover:underline"
      >
        {open ? 'Hide details' : 'What each level means'}
        <span className="sr-only"> for {group.title}</span>
        <ChevronDown size={18} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Technical skills"
      intro={`Rated by me on five levels, from ${levels[0].name} to ${levels.at(-1).name}, based on what I have used and where.`}
    >
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {[0, 1].map((column) => (
          <div key={column} className="grid gap-4">
            {skillGroups
              .filter((_, index) => index % 2 === column)
              .map((group) => (
                <SkillCard key={group.title} group={group} />
              ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
