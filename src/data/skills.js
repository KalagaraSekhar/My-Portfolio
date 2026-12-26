// Change a level here and the whole site updates.
//
// evidence: one short line on where the skill was used. Shown to visitors.
// confirm:  true when no code in the public repositories shows the skill. The
//           level is then a cautious guess. A note appears in development only.

export const levels = [
  {
    level: 1,
    name: 'Foundational',
    meaning: 'I understand the basic concepts and syntax and can perform simple tasks with guidance.',
  },
  {
    level: 2,
    name: 'Developing',
    meaning: 'I can use the technology for basic implementations and understand its common workflows.',
  },
  {
    level: 3,
    name: 'Working proficiency',
    meaning: 'I have practical project experience and can independently implement common functionality.',
  },
  {
    level: 4,
    name: 'Strong working proficiency',
    meaning: 'I have substantial practical experience and can independently handle more complex implementations and troubleshooting.',
  },
  {
    level: 5,
    name: 'Advanced',
    meaning: 'I can handle complex implementations, architectural decisions, optimization and deeper technical problem-solving.',
  },
];

export const skillGroups = [
  {
    title: 'Programming',
    skills: [
      { name: 'Python', level: 3, evidence: 'Backends of two AI applications' },
      { name: 'Java', level: 3, evidence: 'Spring Boot services' },
      { name: 'C', level: 2, evidence: 'Learning data structures and algorithms', confirm: true },
      { name: 'C++', level: 1, evidence: null, confirm: true },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', level: 3, evidence: 'Interfaces of two deployed web apps' },
      { name: 'JavaScript', level: 3, evidence: 'Web app interfaces and API calls' },
      { name: 'HTML', level: 3, evidence: 'Page structure in every web project' },
      { name: 'CSS', level: 3, evidence: 'Responsive layouts and component styles' },
      { name: 'Tailwind CSS', level: 2, evidence: 'Layout and styling in a React app' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'REST APIs', level: 3, evidence: 'FastAPI and Spring Boot endpoints' },
      { name: 'Spring Boot', level: 2, evidence: 'A small set of microservices' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', level: 3, evidence: 'Schema, migrations and row locks' },
      { name: 'MySQL', level: 3, evidence: 'SQL practice and Spring Boot data access' },
      { name: 'Firebase Firestore', level: 2, evidence: 'Storing app data in a mobile project' },
      { name: 'Amazon RDS', level: 1, evidence: null, confirm: true },
    ],
  },
  {
    title: 'AI and machine learning',
    skills: [
      { name: 'LLM Integration', level: 3, evidence: 'Gemini, Ollama and NVIDIA Nemotron models' },
      { name: 'Retrieval-Augmented Generation', level: 3, evidence: 'Hybrid search over source code' },
      { name: 'AI Application Development', level: 3, evidence: 'Two deployed AI applications' },
      { name: 'Agentic AI', level: 2, evidence: 'Tool use, planning and memory in agents' },
    ],
  },
  {
    title: 'Cloud and DevOps',
    skills: [
      { name: 'Vercel', level: 3, evidence: 'Hosting for two web apps' },
      { name: 'Docker', level: 2, evidence: 'Container images and an isolated test runner' },
      { name: 'Railway', level: 2, evidence: 'Hosting for Python backends' },
      { name: 'AWS', level: 1, evidence: 'AWS Certified Cloud Practitioner' },
      { name: 'Kubernetes', level: 1, evidence: null, confirm: true },
      { name: 'Jenkins', level: 1, evidence: null, confirm: true },
    ],
  },
  {
    title: 'Development tools',
    skills: [
      { name: 'Git', level: 3, evidence: 'Branches, merges and releases' },
      { name: 'GitHub', level: 3, evidence: 'Public repositories and documentation' },
      { name: 'VS Code', level: 2, evidence: null, confirm: true },
      { name: 'Maven', level: 2, evidence: 'Builds for Java services' },
      { name: 'Figma', level: 1, evidence: null, confirm: true },
      { name: 'Eclipse', level: 1, evidence: null, confirm: true },
    ],
  },
];
