import { Check, CircleDashed, Target, TriangleAlert } from 'lucide-react';
import ArchitectureDiagram from '../../components/ArchitectureDiagram.jsx';
import { Block, CaseStudyLayout, Challenges, Gallery, MarkedList, Paragraphs, Prose, Steps } from '../../components/CaseStudy.jsx';
import { studyBuddy as project } from '../../data/projects.js';

// A section is listed and rendered only when its content exists.
const sections = [
  { id: 'overview', title: 'Project overview', content: project.overview },
  { id: 'problem', title: 'Problem', content: project.problem },
  { id: 'objectives', title: 'Objectives', content: project.objectives },
  { id: 'architecture', title: 'Architecture', content: project.architecture },
  { id: 'workflow', title: 'Agent workflow', content: project.workflow },
  { id: 'memory', title: 'Persistent memory', content: project.memory },
  { id: 'implementation', title: 'Implementation', content: project.implementation },
  { id: 'screens', title: 'Screenshots', content: project.screenshots },
  { id: 'challenges', title: 'Engineering challenges', content: project.challenges },
  { id: 'results', title: 'Verified results', content: project.results?.items },
  { id: 'future', title: 'Limits and next steps', content: project.future },
].filter((section) => section.content?.length);

const views = {
  overview: () => <Paragraphs items={project.overview} />,
  problem: () => <Paragraphs items={project.problem} />,
  objectives: () => <MarkedList items={project.objectives} icon={Target} tone="text-blue" />,
  architecture: () => (
    <>
      <ArchitectureDiagram rows={project.architecture} note={project.architectureNote} label="Agentic Study Buddy architecture" />
      <h3 className="mt-10 mb-3 text-xl font-medium">Technology stack</h3>
      <ul className="flex flex-wrap gap-2">
        {project.technologies.map((name) => (
          <li key={name} className="rounded-md border border-line bg-raised px-3 py-1.5">
            {name}
          </li>
        ))}
      </ul>
    </>
  ),
  workflow: () => <Steps items={project.workflow} />,
  memory: () => <Paragraphs items={project.memory} />,
  implementation: () => (
    <ul className="grid gap-4 md:grid-cols-2">
      {project.implementation.map(({ title, text }) => (
        <li key={title} className="rounded-lg bg-panel p-6">
          <h3 className="text-xl font-medium">{title}</h3>
          <p className="mt-2 text-muted">{text}</p>
        </li>
      ))}
    </ul>
  ),
  screens: () => <Gallery images={project.screenshots} />,
  challenges: () => <Challenges items={project.challenges} />,
  results: () => (
    <>
      <Prose className="mb-4">
        <p>{project.results.intro}</p>
      </Prose>
      <MarkedList items={project.results.items} icon={Check} />
      {project.results.note && <p className="mt-5 max-w-2xl text-muted">{project.results.note}</p>}
    </>
  ),
  future: () => (
    <div className="space-y-8">
      {project.limits?.length > 0 && <MarkedList items={project.limits} icon={TriangleAlert} tone="text-muted" />}
      <div>
        <h3 className="mb-3 text-xl font-medium text-violet">Planned next</h3>
        <MarkedList items={project.future} icon={CircleDashed} tone="text-violet" />
      </div>
    </div>
  ),
};

export default function StudyBuddy() {
  return (
    <CaseStudyLayout project={project} sections={sections}>
      {sections.map(({ id, title }) => (
        <Block key={id} id={id} title={title}>
          {views[id]()}
        </Block>
      ))}
    </CaseStudyLayout>
  );
}
