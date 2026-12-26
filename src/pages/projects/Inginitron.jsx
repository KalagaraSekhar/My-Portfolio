import { Check, CircleDashed, TriangleAlert } from 'lucide-react';
import ArchitectureDiagram from '../../components/ArchitectureDiagram.jsx';
import { Block, CaseStudyLayout, Challenges, Gallery, MarkedList, Prose, Steps } from '../../components/CaseStudy.jsx';
import PatchGate from '../../components/PatchGate.jsx';
import { inginitron as project } from '../../data/projects.js';

const sections = [
  { id: 'purpose', title: 'Purpose' },
  { id: 'architecture', title: 'System architecture' },
  { id: 'agents', title: 'Agent workflow' },
  { id: 'rag', title: 'Code retrieval (RAG)' },
  { id: 'patches', title: 'Patch proposals' },
  { id: 'sandbox', title: 'Sandbox' },
  { id: 'database', title: 'Database' },
  { id: 'testing', title: 'Testing' },
  { id: 'challenges', title: 'Engineering challenges' },
  { id: 'status', title: 'Current status' },
  { id: 'screens', title: 'Screenshots' },
];

const tableCount = project.schema.reduce((total, group) => total + group.tables.length, 0);

export default function Inginitron() {
  return (
    <CaseStudyLayout project={project} sections={sections}>
      <Block id="purpose" title="Purpose">
        <Prose>
          <p>
            A general chat assistant does not know the project it is asked about, and code it suggests may be wrong. INGINITRON
            aims for answers that point to real files and lines, and changes that are reviewed and tested first.
          </p>
          <p>It follows three steps: understand the codebase, prepare a change, then validate it. A person makes the final decision.</p>
        </Prose>
      </Block>

      <Block id="architecture" title="System architecture">
        <ArchitectureDiagram rows={project.architecture} note={project.architectureNote} label="INGINITRON architecture" />
      </Block>

      <Block id="agents" title="Agent workflow">
        <Prose>
          <p>
            A planner matches the request against four specialists and combines their guidance into one plan. A single model then does the
            work with tools, for up to nine rounds, and gathers evidence from the source before it answers.
          </p>
        </Prose>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.specialists.map(({ name, does }) => (
            <div key={name} className="rounded-lg bg-panel p-5">
              <dt className="font-display text-xl font-medium">{name}</dt>
              <dd className="mt-1 text-muted">{does}</dd>
            </div>
          ))}
        </dl>
        <Prose className="mt-6">
          <p>File discovery goes through a small MCP server that is limited to the selected project and can only read.</p>
        </Prose>
      </Block>

      <Block id="rag" title="Code retrieval (RAG)">
        <Steps items={project.retrieval} />
        <h3 className="mt-12 text-2xl font-medium">What decides the ranking</h3>
        <p className="mt-1 max-w-2xl text-muted">Each result gets one score. These are the shares, in percent, that each signal adds to it.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {project.weights.map(({ title, parts }) => (
            <figure key={title} className="rounded-lg bg-panel p-6">
              <figcaption className="font-display text-lg font-medium">{title}</figcaption>
              <ul className="mt-4 space-y-4">
                {parts.map(({ label, value }) => (
                  <li key={label}>
                    <div className="flex justify-between">
                      <span>{label}</span>
                      <span className="font-medium tabular-nums">{value}%</span>
                    </div>
                    <div aria-hidden="true" className="mt-1.5 h-2.5 rounded-sm bg-raised">
                      <div className="h-full rounded-sm bg-blue" style={{ width: `${value}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </figure>
          ))}
        </div>
      </Block>

      <Block id="patches" title="Patch proposals">
        <Prose>
          <p>
            The AI never edits a file directly. It returns a proposal shown as a diff. When a proposal is approved through the API, the change
            is tested on a copy of the project, and only a passing change reaches the real file.
          </p>
          <p>In the web app today, the flow stops at the review, and the developer applies the change by hand.</p>
        </Prose>
        <div className="mt-7 max-w-xl">
          <PatchGate />
        </div>
      </Block>

      <Block id="sandbox" title="Sandbox">
        <Prose>
          <p>Tests run in a throwaway Docker container, because code that was just changed should not be trusted yet.</p>
        </Prose>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {project.sandbox.map(({ setting, reason }) => (
            <div key={setting} className="py-4 sm:grid sm:grid-cols-2 sm:gap-8">
              <dt className="font-medium">{setting}</dt>
              <dd className="text-muted">{reason}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-2xl text-muted">These are the settings in the code. They have not been through an independent security audit.</p>
      </Block>

      <Block id="database" title="Database">
        <Prose>
          <p>
            PostgreSQL holds {tableCount} application tables, built up through {project.migrations} Alembic migrations.
          </p>
        </Prose>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {project.schema.map(({ group, tables }) => (
            <div key={group} className="rounded-lg border border-line p-6 md:last:col-span-2">
              <h3 className="text-xl font-medium">{group}</h3>
              <dl className="mt-3 space-y-3">
                {tables.map(([name, holds]) => (
                  <div key={name}>
                    <dt className="font-medium break-words text-blue">{name}</dt>
                    <dd className="text-base text-muted">{holds}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Block>

      <Block id="testing" title="Testing">
        <div className="rounded-xl bg-panel p-6 sm:p-8">
          <p className="font-display text-4xl font-semibold text-cyan">{project.tests.passed} tests pass</p>
          <p className="mt-1 text-lg">
            {project.tests.skipped} skipped, checked on {project.tests.date}
          </p>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {project.tests.facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-base text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Prose className="mt-6">
          <p>{project.tests.covers}</p>
          <p>{project.tests.caveat}</p>
        </Prose>
      </Block>

      <Block id="challenges" title="Engineering challenges">
        <Challenges items={project.challenges} />
      </Block>

      <Block id="status" title="Current status">
        <div className="space-y-10">
          <div>
            <h3 className="mb-3 text-xl font-medium text-cyan">In the code today</h3>
            <MarkedList items={project.implemented} icon={Check} />
          </div>
          <div>
            <h3 className="mb-3 text-xl font-medium">Known limits</h3>
            <MarkedList items={project.limits} icon={TriangleAlert} tone="text-muted" />
          </div>
          <div>
            <h3 className="mb-3 text-xl font-medium text-violet">Planned next</h3>
            <MarkedList items={project.planned} icon={CircleDashed} tone="text-violet" />
          </div>
        </div>
      </Block>

      <Block id="screens" title="Screenshots">
        <Gallery images={project.screenshots} />
      </Block>
    </CaseStudyLayout>
  );
}
