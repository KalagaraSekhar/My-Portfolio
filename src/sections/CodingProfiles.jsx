import { SiCodechef, SiHackerrank, SiLeetcode } from 'react-icons/si';
import { ArrowUpRight } from 'lucide-react';
import Section from '../components/Section.jsx';
import { site } from '../config/site.js';

const username = (url) => url.replace(/\/$/, '').split('/').pop();

const platforms = [
  {
    name: 'LeetCode',
    icon: SiLeetcode,
    hover: 'group-hover:text-[#ffa116]',
    text: 'Explore my coding practice, algorithmic problem-solving, and contest participation.',
    href: site.leetcodeUrl,
  },
  {
    name: 'CodeChef',
    icon: SiCodechef,
    hover: 'group-hover:text-[#c9a27e]',
    text: 'Explore my competitive programming activity, problem-solving progress, and coding practice.',
    href: site.codechefUrl,
  },
  {
    name: 'HackerRank',
    icon: SiHackerrank,
    hover: 'group-hover:text-[#2ec866]',
    text: 'Explore my programming practice, technical assessments, and coding challenges.',
    href: site.hackerrankUrl,
  },
].filter((platform) => platform.href);

export default function CodingProfiles() {
  return (
    <div className="border-y border-line bg-panel">
      <Section
        id="coding"
        title="Coding Profiles"
        intro="Explore my problem-solving journey and coding practice across competitive programming platforms."
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {platforms.map(({ name, icon: Icon, hover, text, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-line bg-ink p-6 transition-colors hover:border-muted sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <Icon size={44} aria-hidden="true" className={`shrink-0 text-text transition-colors ${hover}`} />
                  <div className="min-w-0">
                    <h3 className="text-2xl leading-tight font-medium">{name}</h3>
                    <span className="block text-base text-muted">{username(href)}</span>
                  </div>
                </div>
                <span className="mt-6 flex-1 text-muted">{text}</span>
                <span className="mt-6 flex items-center gap-2 font-medium text-blue">
                  View {name} Profile
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
