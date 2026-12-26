import { useMemo, useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { ArrowLeft, ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '../config/site.js';
import { projects } from '../data/projects.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import Button from './Button.jsx';
import Screenshot from './Screenshot.jsx';

export function CaseStudyLayout({ project, sections, children }) {
  const ids = useMemo(() => sections.map((section) => section.id), [sections]);
  const active = useActiveSection(ids, true);
  const [menuOpen, setMenuOpen] = useState(false);
  const next = projects.find((item) => item.slug !== project.slug);

  const contents = (linkClass, onClick) =>
    sections.map(({ id, title }) => (
      <li key={id}>
        <Link to={`#${id}`} onClick={onClick} aria-current={id === active ? 'true' : undefined} className={linkClass(id === active)}>
          {title}
        </Link>
      </li>
    ));

  return (
    <article className="mx-auto max-w-6xl px-5 pt-6 pb-20 sm:px-8">
      <Link to={site.showProjectShowcase ? '/#projects' : '/'} className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-text">
        <ArrowLeft size={18} aria-hidden="true" /> {site.showProjectShowcase ? 'All projects' : 'Home'}
      </Link>

      <header className="mt-6">
        <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] font-bold">{project.title}</h1>
        <p className="mt-3 text-lg text-blue">{project.category}</p>
        <p className="mt-5 max-w-3xl text-xl text-muted">{project.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button href={project.liveUrl} external>
              <ExternalLink size={18} aria-hidden="true" /> Live Demo
            </Button>
          )}
          {project.repoUrl && (
            <Button href={project.repoUrl} variant="secondary" external>
              <FaGithub size={18} aria-hidden="true" /> View source on GitHub
            </Button>
          )}
        </div>
        {project.contribution && <p className="mt-4 text-base text-muted">{project.contribution}</p>}
        {project.thumbnail && (
          <figure className="mt-10">
            <Screenshot
              image={project.thumbnail}
              sizes="(min-width: 1152px) 1088px, 100vw"
              eager
              className="w-full rounded-xl border border-line"
            />
            {project.thumbnail.caption && <figcaption className="mt-3 text-base text-muted">{project.thumbnail.caption}</figcaption>}
          </figure>
        )}
      </header>

      <details
        open={menuOpen}
        onToggle={(event) => setMenuOpen(event.currentTarget.open)}
        className="group sticky top-16 z-30 -mx-5 mt-10 border-y border-line bg-ink sm:-mx-8 lg:hidden"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 sm:px-8 [&::-webkit-details-marker]:hidden">
          <span>
            <span className="text-muted">On this page: </span>
            {sections.find((section) => section.id === active)?.title}
          </span>
          <ChevronDown size={18} aria-hidden="true" className="transition-transform group-open:rotate-180" />
        </summary>
        <nav aria-label="On this page">
          <ul className="grid max-h-[60vh] overflow-y-auto border-t border-line px-5 py-2 sm:grid-cols-2 sm:px-8">
            {contents(
              (isActive) => `flex min-h-11 items-center ${isActive ? 'text-blue' : 'text-text'}`,
              () => setMenuOpen(false),
            )}
          </ul>
        </nav>
      </details>

      <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24 text-base">
            {contents(
              (isActive) =>
                `block border-l-2 py-1.5 pl-4 transition-colors hover:text-text ${isActive ? 'border-blue text-text' : 'border-line text-muted'}`,
            )}
          </ul>
        </nav>
        <div className="min-w-0 space-y-16 md:space-y-20">{children}</div>
      </div>

      {next && (
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-xl border border-line bg-panel p-6 transition-colors hover:border-blue-deep hover:bg-raised sm:p-8"
        >
          <span>
            <span className="block text-muted">Next project</span>
            <span className="block font-display text-2xl font-medium">{next.title}</span>
          </span>
          <ArrowRight aria-hidden="true" className="shrink-0 text-blue" />
        </Link>
      )}
    </article>
  );
}

export function Block({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-14 lg:scroll-mt-0">
      <h2 id={`${id}-title`} className="mb-5 text-3xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Prose({ children, className = '' }) {
  return <div className={`max-w-2xl space-y-4 text-lg text-muted ${className}`}>{children}</div>;
}

export function Paragraphs({ items }) {
  return (
    <Prose>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </Prose>
  );
}

// For real sequences only.
export function Steps({ items }) {
  return (
    <ol>
      {items.map(({ title, text }, index) => (
        <li key={title} className="relative flex gap-5 pb-7 last:pb-0">
          {index < items.length - 1 && <span aria-hidden="true" className="absolute top-9 bottom-0 left-[1.0625rem] w-0.5 bg-line" />}
          <span
            aria-hidden="true"
            className="z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-raised font-display font-medium text-blue"
          >
            {index + 1}
          </span>
          <div className="max-w-2xl">
            <h3 className="text-xl leading-9 font-medium">{title}</h3>
            <p className="text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Challenges({ items }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map(({ problem, approach }) => (
        <li key={problem} className="grid gap-2 py-6 md:grid-cols-2 md:gap-10">
          <h3 className="text-xl leading-snug font-medium">{problem}</h3>
          <p className="text-muted">{approach}</p>
        </li>
      ))}
    </ul>
  );
}

export function MarkedList({ items, icon: Icon, tone = 'text-cyan' }) {
  return (
    <ul className="max-w-2xl space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Icon size={20} aria-hidden="true" className={`mt-1 shrink-0 ${tone}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Gallery({ images }) {
  return (
    <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
      {images.map((image, index) => (
        <figure key={image.src} className={images.length % 2 === 1 && index === 0 ? 'md:col-span-2' : ''}>
          <a href={image.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-line transition-colors hover:border-muted">
            <Screenshot image={image} sizes="(min-width: 1024px) 800px, 100vw" className="w-full" />
            <span className="sr-only"> (opens the full-size image in a new tab)</span>
          </a>
          <figcaption className="mt-3 text-base text-muted">{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
