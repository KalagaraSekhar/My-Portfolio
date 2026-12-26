import { FaGithub } from 'react-icons/fa6';
import { Check, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import Section from '../components/Section.jsx';
import Button from '../components/Button.jsx';
import Screenshot from '../components/Screenshot.jsx';
import { projects } from '../data/projects.js';

function ProjectCard({ project }) {
  const { title, category, summary, highlights, technologies, thumbnail, slug, repoUrl, liveUrl } = project;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-panel">
      {thumbnail && (
        <Link to={`/projects/${slug}`} aria-hidden="true" tabIndex={-1} className="group block overflow-hidden border-b border-line">
          <Screenshot
            image={{ ...thumbnail, alt: '' }}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-3xl font-semibold">{title}</h3>
        <p className="mt-1 text-blue">{category}</p>
        <p className="mt-4 text-muted">{summary}</p>
        <ul className="mt-5 space-y-2">
          {highlights.map((item) => (
            <li key={item} className="flex gap-3">
              <Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-cyan" />
              {item}
            </li>
          ))}
        </ul>
        <ul aria-label="Technologies" className="mt-6 mb-8 flex flex-wrap gap-2 text-base">
          {technologies.map((name) => (
            <li key={name} className="rounded bg-raised px-2.5 py-1">
              {name}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3">
          <Button to={`/projects/${slug}`}>
            View Details<span className="sr-only"> of {title}</span>
          </Button>
          {repoUrl && (
            <Button href={repoUrl} variant="secondary" external>
              <FaGithub size={18} aria-hidden="true" /> GitHub<span className="sr-only"> source of {title}</span>
            </Button>
          )}
          {liveUrl && (
            <Button href={liveUrl} variant="secondary" external>
              <ExternalLink size={18} aria-hidden="true" /> Live Demo<span className="sr-only"> of {title}</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="Two AI applications I built and deployed. Each has a page on how it works and where its limits are.">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
