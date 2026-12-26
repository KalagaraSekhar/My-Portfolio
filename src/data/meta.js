// Page titles and descriptions. Also read by vite.config.js at build time.
// unlisted: the page opens by its address, but is left out of the sitemap and
// asks search engines not to list it.
export const pageMeta = {
  '/': {
    title: 'Kalagara Purna Venkata Sekhar, Computer Science undergraduate',
    description:
      'Portfolio of Kalagara Purna Venkata Sekhar, a Computer Science undergraduate at KL University interested in AI engineering, full-stack development and backend systems.',
  },
  '/projects/agentic-study-buddy': {
    unlisted: true,
    title: 'Agentic Study Buddy, a case study by Purna Venkata Sekhar',
    description: 'How Agentic Study Buddy works: an NVIDIA Nemotron study assistant with agent tools, persistent memory, adaptive quizzes and study plans.',
  },
  '/projects/inginitron': {
    unlisted: true,
    title: 'INGINITRON, a case study by Purna Venkata Sekhar',
    description:
      'How INGINITRON works: an agentic developer tool with code retrieval, change impact analysis, human-approved patches and sandboxed tests.',
  },
  '/manage-resume': {
    unlisted: true,
    title: 'Manage resume',
    description: 'Private page for the owner of this portfolio.',
  },
};
