// The one place to change contact details, profile links and resume settings.
// Use null for anything you do not have. The site then hides it or shows a
// clear state, and never a broken link.

// The Wellfound editing page works only for its owner, so it is never linked.
const publicOnly = (url) => (url && !/\/profile\/edit/i.test(url) ? url : null);

export const site = {
  contactEmail: '2400032407cse3@gmail.com',
  contactPhone: '+91 7989952915',

  githubUrl: 'https://github.com/KalagaraSekhar',
  linkedinUrl: 'https://www.linkedin.com/in/purna-venkata-sekhar-kalagara-099885348/',
  publicWellfoundUrl: publicOnly('https://wellfound.com/u/purna-venkata-sekhar-kalagara'),

  leetcodeUrl: 'https://leetcode.com/u/kl2400032407/',
  codechefUrl: 'https://www.codechef.com/users/kl2400032407',
  hackerrankUrl: 'https://www.hackerrank.com/profile/kl2400032407',

  // false: the home page has no project section and nothing links to the case
  // studies, but their addresses still open. true: brings the section back.
  showProjectShowcase: false,
};

export const mailLink = site.contactEmail && `mailto:${site.contactEmail}`;
export const phoneLink = site.contactPhone && `tel:${site.contactPhone.replace(/[^+\d]/g, '')}`;

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, '');
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const resumeConfig = {
  downloadName: 'Sekhar_Kalagara_Resume.pdf',
  bucket: 'resumes',
  maxBytes: 5 * 1024 * 1024,
  managePath: '/manage-resume',

  // Online storage. Null until both environment variables are set.
  supabase: supabaseUrl && supabaseKey ? { url: supabaseUrl, key: supabaseKey } : null,

  // Fallback: public/resume/sekhar-resume.pdf, detected at build time.
  bundledUrl: __HAS_RESUME__ ? `${import.meta.env.BASE_URL}resume/sekhar-resume.pdf` : null,
};
