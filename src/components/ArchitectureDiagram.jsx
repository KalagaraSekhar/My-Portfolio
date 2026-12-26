import { ArrowDown } from 'lucide-react';

const tones = {
  base: 'border-line bg-panel',
  agent: 'border-blue-deep bg-raised',
};

function Node({ node }) {
  return (
    <div className={`rounded-lg border px-5 py-4 ${tones[node.tone ?? 'base']}`}>
      <p className="font-display text-lg font-medium">{node.title}</p>
      <p className="text-base leading-snug text-muted">{node.detail}</p>
    </div>
  );
}

// rows: an array of rows with one or two nodes. In a two-column row, null
// leaves that column empty. On phones each branch is stacked in full.
export default function ArchitectureDiagram({ rows, note, label }) {
  const splitAt = rows.findIndex((row) => row.length === 2);
  const trunk = rows.slice(0, splitAt);
  const branches = [0, 1].map((column) => rows.slice(splitAt).map((row) => row[column]).filter(Boolean));

  return (
    <figure aria-label={label}>
      <ol>
        {trunk.map(([node]) => (
          <li key={node.title}>
            <Node node={node} />
            <ArrowDown aria-hidden="true" className="mx-auto my-2 text-blue" size={22} />
          </li>
        ))}
      </ol>
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        {branches.map((branch) => (
          <ol key={branch[0].title} className="flex flex-col">
            {branch.map((node, index) => (
              <li key={node.title}>
                {index > 0 && <ArrowDown aria-hidden="true" className="mx-auto my-2 text-blue" size={22} />}
                <Node node={node} />
              </li>
            ))}
          </ol>
        ))}
      </div>
      {note && <figcaption className="mt-5 max-w-2xl text-base text-muted">{note}</figcaption>}
    </figure>
  );
}
