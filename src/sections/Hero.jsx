import * as m from 'motion/react-m';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { Mail } from 'lucide-react';
import { Link } from 'react-router';
import Button from '../components/Button.jsx';
import ResumeButton from '../components/ResumeButton.jsx';
import FocusStack from '../components/FocusStack.jsx';
import { profile } from '../data/profile.js';
import { site } from '../config/site.js';

const shortcut = 'inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-text';

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 md:pt-16 md:pb-24">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-12">
        <m.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
          <h1 id="home-title" className="text-[clamp(2.75rem,5.4vw,4.125rem)] leading-[1] font-bold">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-lg font-display text-2xl leading-snug font-medium text-blue md:text-[1.75rem]">{profile.headline}</p>
          <p className="mt-5 max-w-lg text-lg text-muted">{profile.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ResumeButton variant="primary" />
            <Button to="/#focus" variant="secondary">
              What I Focus On
            </Button>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-7">
            <li>
              <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className={shortcut}>
                <FaGithub size={20} aria-hidden="true" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className={shortcut}>
                <FaLinkedin size={20} aria-hidden="true" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <Link to="/#contact" className={shortcut}>
                <Mail size={20} aria-hidden="true" /> Contact
              </Link>
            </li>
          </ul>
        </m.div>
        <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <FocusStack />
        </m.div>
      </div>
    </section>
  );
}
