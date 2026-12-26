import { mailLink, phoneLink, site } from '../config/site.js';
import { profile } from '../data/profile.js';

const footerLinks = [
  ['Email', mailLink],
  ['Call', phoneLink],
  ['LinkedIn', site.linkedinUrl, true],
  ['GitHub', site.githubUrl, true],
  ['Wellfound', site.publicWellfoundUrl, true],
].filter(([, href]) => href);

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-8 text-base text-muted sm:px-8">
        <p>{profile.name}</p>
        <ul className="flex flex-wrap gap-x-6">
          {footerLinks.map(([label, href, external]) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex min-h-11 items-center transition-colors hover:text-text"
              >
                {label}
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
