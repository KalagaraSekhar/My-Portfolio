import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { SiWellfound } from 'react-icons/si';
import { ArrowRight, ArrowUpRight, Download, FileText } from 'lucide-react';
import { Link } from 'react-router';
import Section from '../components/Section.jsx';
import { useResumeAction } from '../components/ResumeButton.jsx';
import { site } from '../config/site.js';

const profiles = [
  {
    name: 'GitHub',
    icon: FaGithub,
    text: 'Explore my repositories, source code, technical experiments, and development work.',
    action: 'Explore GitHub',
    href: site.githubUrl,
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    text: 'Connect with me and explore my professional journey, achievements, and updates.',
    action: 'View LinkedIn Profile',
    href: site.linkedinUrl,
  },
  {
    name: 'Wellfound',
    icon: SiWellfound,
    text: 'Explore my professional profile and opportunities in the startup ecosystem.',
    action: 'View Wellfound Profile',
    href: site.publicWellfoundUrl,
  },
];

const frame = 'flex h-full w-full flex-col rounded-xl border border-line p-6 text-left sm:p-7';
const interactive = `${frame} group bg-panel transition-colors hover:border-blue-deep hover:bg-raised`;

function Content({ icon: Icon, name, text, action, actionIcon: ActionIcon, muted }) {
  return (
    <>
      <Icon size={36} aria-hidden="true" className={muted ? 'text-muted' : 'text-text'} />
      <h3 className="mt-6 text-2xl font-medium">{name}</h3>
      <span className="mt-2 flex-1 text-muted">{text}</span>
      <span className={`mt-6 flex items-center gap-2 font-medium ${muted ? 'text-muted' : 'text-blue'}`}>
        {action}
        {ActionIcon && <ActionIcon size={18} aria-hidden="true" />}
      </span>
    </>
  );
}

function ProfileCard({ profile }) {
  if (!profile.href) {
    return (
      <div className={frame}>
        <Content {...profile} action="Profile URL required" muted />
      </div>
    );
  }
  return (
    <a href={profile.href} target="_blank" rel="noopener noreferrer" className={interactive}>
      <Content {...profile} actionIcon={ArrowUpRight} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function ResumeCard() {
  const { label, to, href, download, onDownload, busy } = useResumeAction();
  const content = (
    <Content
      icon={FileText}
      name="Resume"
      text="Explore my academic background, technical skills, projects, and professional achievements."
      action={label}
      actionIcon={to ? ArrowRight : Download}
    />
  );
  if (to) {
    return (
      <Link to={to} className={interactive}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} download={download} className={interactive}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" aria-disabled={busy || undefined} onClick={busy ? undefined : onDownload} className={interactive}>
      {content}
    </button>
  );
}

export default function Presence() {
  return (
    <Section
      id="presence"
      title="Professional Presence"
      intro="Explore my work, professional journey, technical contributions, and career profile."
    >
      <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {profiles.map((profile) => (
          <li key={profile.name}>
            <ProfileCard profile={profile} />
          </li>
        ))}
        <li>
          <ResumeCard />
        </li>
      </ul>
    </Section>
  );
}
