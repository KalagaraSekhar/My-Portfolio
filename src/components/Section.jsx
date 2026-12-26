import Reveal from './Reveal.jsx';

export default function Section({ id, title, intro, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20 ${className}`}>
      <Reveal className="mb-10 max-w-2xl md:mb-14">
        <h2 id={`${id}-title`} className="text-4xl font-semibold md:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
