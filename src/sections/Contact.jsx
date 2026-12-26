import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { SiWellfound } from 'react-icons/si';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import { mailLink, phoneLink, site } from '../config/site.js';

const channels = [
  { label: 'Email', field: 'contactEmail', text: site.contactEmail, href: mailLink, icon: Mail },
  { label: 'Mobile', field: 'contactPhone', text: site.contactPhone, href: phoneLink, icon: Phone },
  { label: 'LinkedIn', text: 'Purna Venkata Sekhar Kalagara', href: site.linkedinUrl, icon: FaLinkedin, external: true },
  { label: 'GitHub', text: 'KalagaraSekhar', href: site.githubUrl, icon: FaGithub, external: true },
  { label: 'Wellfound', text: 'purna-venkata-sekhar-kalagara', href: site.publicWellfoundUrl, icon: SiWellfound, external: true },
];
const missing = channels.filter((channel) => !channel.href && channel.field);

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 id="contact-title" className="text-4xl leading-tight font-semibold md:text-5xl">
            Have an interesting problem to solve? Let’s connect.
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted">I am happy to talk about opportunities, projects and engineering problems.</p>
          <div className="mt-8">
            {mailLink ? (
              <Button href={mailLink}>
                <Mail size={18} aria-hidden="true" /> Send me an email
              </Button>
            ) : (
              <Button href={site.linkedinUrl} external>
                <FaLinkedin size={18} aria-hidden="true" /> Message me on LinkedIn
              </Button>
            )}
          </div>
        </Reveal>
        <ul className="min-w-0 divide-y divide-line self-start border-y border-line">
          {channels
            .filter((channel) => channel.href)
            .map(({ label, text, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex min-h-18 items-center gap-5 py-3.5 transition-colors hover:text-blue"
                >
                  <Icon size={24} aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-blue" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-base text-muted">{label}</span>
                    <span className="block font-display text-lg wrap-anywhere sm:text-xl">{text}</span>
                  </span>
                  {external && <ArrowUpRight aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-blue" />}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          {import.meta.env.DEV &&
            missing.map(({ label, field }) => (
              <li key={field} className="py-4 text-violet">
                Development note: {label} is hidden. Set {field} in src/config/site.js.
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
