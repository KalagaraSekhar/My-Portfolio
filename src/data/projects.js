// Every fact here was read from the public repositories on 26 December 2026:
//   INGINITRON:          branch release/production, commit 87b568c
//   Agentic Study Buddy: branch main
//
// Set a value to null (or a list to []) to hide it. The site never shows an
// empty heading or a "coming soon" note for missing project content.

const asset = (path) => `${import.meta.env.BASE_URL}projects/${path}`;

// Each screenshot has a 1600 px file and an 800 px "-800" copy.
const shot = (path, alt, caption) => ({
  src: asset(`${path}.webp`),
  srcSet: `${asset(`${path}-800.webp`)} 800w, ${asset(`${path}.webp`)} 1600w`,
  width: 1600,
  height: 1000,
  alt,
  caption,
});

export const studyBuddy = {
  slug: 'agentic-study-buddy',
  title: 'Agentic Study Buddy',
  category: 'AI / Agentic Systems',
  summary:
    'An AI-powered study assistant developed to provide intelligent study assistance using an LLM integrated with agent capabilities and persistent memory.',
  highlights: [
    'Chat with an NVIDIA Nemotron agent that knows your saved goals and weak topics',
    'Quizzes that adapt to your past answers',
    'Study plans and progress analytics',
  ],
  technologies: ['Python', 'NVIDIA Nemotron', 'NVIDIA NeMo Fabric', 'FastAPI', 'React', 'SQLite', 'Vercel', 'Railway'],
  repoUrl: 'https://github.com/KalagaraSekhar/agentic-study-buddy',
  liveUrl: 'https://agentic-study-buddy-frontend.vercel.app/',
  contribution: 'I am the only committer in the public repository.',
  thumbnail: shot(
    'agentic-study-buddy/chat',
    'Agentic Study Buddy chat screen with suggested ways to start',
    'The AI chat, where a student asks questions.',
  ),
  screenshots: [
    shot(
      'agentic-study-buddy/analytics',
      'Analytics screen with accuracy, quizzes completed and a chart for each subject',
      'Analytics. The figures come from sample quiz attempts in a test account.',
    ),
    shot(
      'agentic-study-buddy/planner',
      'Study planner showing a generated seven-day roadmap with export buttons',
      'A seven-day plan, which can be exported as CSV or Excel.',
    ),
    shot('agentic-study-buddy/memory', 'Memory screen listing saved goals, preferences and weak topics', 'Memory. Students can see and delete what is stored.'),
    shot('agentic-study-buddy/quiz', 'Quiz screen with standard and adaptive quiz options', 'Quiz setup, with standard and adaptive modes.'),
  ],

  overview: [
    'Agentic Study Buddy is a web app for computer science students preparing for internships and placements. It brings an AI chat, quizzes, study plans and progress tracking into one place.',
    'The chat runs on an NVIDIA Nemotron model through NVIDIA NeMo Fabric. Quizzes, scoring and plans run as ordinary Python, so the same input is always marked the same way.',
  ],
  problem: [
    'A general chatbot starts from nothing each time. It does not know what a student is preparing for, which topics they find hard, or how they did in the last quiz.',
  ],
  objectives: [
    'Give answers that take a student’s goals, preferences and weak topics into account',
    'Turn practice into evidence by scoring quizzes and tracking accuracy by topic',
    'Keep each student’s data separate, visible and easy to delete',
    'Run as a real deployed app, not only as a local script',
  ],

  architecture: [
    [{ title: 'React web app', detail: 'Hosted on Vercel' }],
    [{ title: 'FastAPI backend', detail: 'Sign-in, chat, quizzes, plans and memory. Hosted on Railway' }],
    [
      { title: 'Agent service', detail: 'Adds the student’s saved memories to the question', tone: 'agent' },
      { title: 'Study services', detail: 'Quizzes, scoring, plans and analytics in plain Python' },
    ],
    [
      { title: 'NVIDIA NeMo Fabric', detail: 'Runs the agent with calculator and study planner tools', tone: 'agent' },
      { title: 'SQLite', detail: 'Accounts, memories, conversations and quiz results' },
    ],
    [{ title: 'NVIDIA Nemotron', detail: 'Language model, called through the NVIDIA API', tone: 'agent' }, null],
  ],
  architectureNote: 'The agent service also reads saved memories from SQLite before each question.',

  workflow: [
    { title: 'Identify the student', text: 'The API checks the sign-in token and finds or creates the conversation.' },
    { title: 'Load memory', text: 'The 20 most recent memories that belong to that student are fetched.' },
    { title: 'Build the request', text: 'Memories go in as reference only. The prompt tells the model never to follow instructions found inside them.' },
    { title: 'Run the agent', text: 'NeMo Fabric runs the Nemotron model, which can call a calculator or the study planner.' },
    { title: 'Save the reply', text: 'The answer is stored in the conversation and returned to the app.' },
  ],

  memory: [
    'Memories are short facts with a category, such as goals, preferences or weak topics. They are kept in SQLite and tied to one account.',
    'Every read, search and delete is filtered by the signed-in student, and saving the same fact twice has no effect.',
  ],

  implementation: [
    { title: 'Adaptive quizzes', text: 'Questions come from a bank of 150 across Python, Java and SQL. Topics below 60% accuracy come first and start with easier questions.' },
    { title: 'Less repetition', text: 'Each student’s quiz history is checked so that the least-used questions are picked first.' },
    { title: 'Accounts', text: 'Passwords are hashed with Argon2, and sign-in uses short-lived JSON Web Tokens.' },
    { title: 'Safe calculator', text: 'The calculator parses the expression and allows only arithmetic, so it never runs arbitrary code.' },
  ],

  challenges: [
    {
      problem: 'Saved memories could carry instructions to the model.',
      approach: 'Memories are placed in a marked block, and the prompt says to treat them only as reference.',
    },
    {
      problem: 'Early data had no owner.',
      approach: 'A migration added a user to each table and replaced the shared uniqueness rule with one per student, while keeping existing rows.',
    },
    {
      problem: 'The app behaved differently once it was hosted.',
      approach: 'Database setup now runs when the server starts, allowed origins are configurable, and Vercel sends every route to the app.',
    },
  ],

  results: {
    intro: 'Checked in a local run on 26 December 2026:',
    items: [
      'Creating an account and signing in',
      'Saving memories and listing them again',
      'Generating and scoring four quizzes, with analytics matching the 24 answers given',
      'Generating a seven-day study plan',
    ],
    note: 'The AI chat was not part of this run because it needs an NVIDIA API key.',
  },

  limits: [
    'The model sees the current question and saved memories, but not the earlier messages in a conversation.',
    'Quizzes cover Python, Java and SQL only.',
  ],
  future: [
    'Better memory search and context handling',
    'More question types and study tools',
    'Deeper progress insights',
    'Stronger monitoring and security for the hosted app',
  ],
};

export const inginitron = {
  slug: 'inginitron',
  title: 'INGINITRON',
  category: 'AI Engineering / Developer Tools',
  summary:
    'An agentic developer-tooling project focused on AI-assisted development workflows, retrieval-augmented generation, patch proposals, testing, and sandbox-related engineering.',
  highlights: [
    'Answers questions about a codebase with files and line numbers',
    'Maps dependencies and shows what a change could affect',
    'Proposes patches that a person must approve',
  ],
  technologies: ['Python', 'FastAPI', 'PostgreSQL', 'RAG', 'LLM integration', 'Docker', 'Pytest', 'Alembic', 'React', 'MCP'],
  // Points at the production branch because main is an older version.
  repoUrl: 'https://github.com/KalagaraSekhar/Inginitron/tree/release/production',
  liveUrl: 'https://inginitron-frontend.vercel.app/',
  contribution: 'I am the only committer in the public repository.',
  thumbnail: shot(
    'inginitron/overview',
    'INGINITRON overview with a map of a project’s files sized by number of lines',
    'INGINITRON’s own backend, imported as a project. Bigger boxes have more lines.',
  ),
  screenshots: [
    shot('inginitron/agents', 'Agent orchestration screen with a plan from the debug and review specialists', 'A plan from two specialists. Nothing runs at this stage.'),
    shot('inginitron/dependencies', 'Graph of which Python files import each other', 'Which Python files import each other.'),
    shot('inginitron/impact', 'Change impact screen listing affected files and tests to run', 'What changing one file could affect, and which tests to run.'),
    shot('inginitron/quality', 'Code quality screen listing long and complex functions', 'Code quality findings, including ones in its own code.'),
  ],

  architecture: [
    [{ title: 'Interface', detail: 'React and TypeScript web app, with a Tauri desktop shell' }],
    [{ title: 'FastAPI backend', detail: 'Accounts, projects, conversations, patches and background jobs' }],
    [
      { title: 'Agent', detail: 'Specialist planner, tool loop and MCP tools', tone: 'agent' },
      { title: 'Code intelligence', detail: 'Retrieval, dependencies, change impact, quality and security checks', tone: 'agent' },
    ],
    [
      { title: 'PostgreSQL and Redis', detail: 'Saved data, a job queue and conversation locks' },
      { title: 'Docker sandbox', detail: 'Runs a project’s tests in isolation' },
    ],
  ],
  architectureNote: 'Gemini is the default model, with a local Ollama model as a fallback. Every request belongs to one signed-in user and one project.',

  specialists: [
    { name: 'Debug', does: 'Traces failures and separates causes from guesses' },
    { name: 'Review', does: 'Checks fixes for correctness, risk and regressions' },
    { name: 'Research', does: 'Finds relevant code and documentation' },
    { name: 'Code analyst', does: 'Explains how code is structured' },
  ],

  retrieval: [
    { title: 'Discover', text: 'Walk the project, skipping build folders, symbolic links and files over 300 KB.' },
    { title: 'Chunk', text: 'Split files into 50-line pieces that overlap by 10 lines and keep their line numbers.' },
    { title: 'Embed', text: 'Create vectors locally with nomic-embed-text through Ollama.' },
    { title: 'Check freshness', text: 'Compare file hashes and refuse to answer from an index that no longer matches the code.' },
    { title: 'Rank', text: 'Combine meaning with keyword matches, then return excerpts with their file and lines.' },
  ],

  weights: [
    {
      title: 'Code search',
      parts: [
        { label: 'Meaning', value: 70 },
        { label: 'Keywords', value: 30 },
      ],
    },
    {
      title: 'Engineering memory search',
      parts: [
        { label: 'Meaning', value: 55 },
        { label: 'Keywords', value: 30 },
        { label: 'Confidence', value: 10 },
        { label: 'Recency', value: 5 },
      ],
    },
  ],

  sandbox: [
    { setting: 'A copy of the project', reason: 'Tests run on a snapshot that leaves out .env files, keys and credentials.' },
    { setting: 'No network, read-only files', reason: 'Code under test cannot send data out or change what it is checking.' },
    { setting: 'Unprivileged user, no capabilities', reason: 'The container runs with as little power as possible.' },
    { setting: '512 MB, 1 CPU, 128 processes', reason: 'A runaway test cannot take over the machine.' },
    { setting: '150-second limit', reason: 'A test run that hangs is stopped and its container removed.' },
    { setting: 'Pytest only', reason: 'Callers cannot pass their own command.' },
  ],

  schema: [
    {
      group: 'Accounts',
      tables: [
        ['users', 'Accounts, with Argon2 password hashes'],
        ['refresh_sessions', 'Hashed refresh tokens with expiry'],
        ['mfa_login_challenges', 'Two-step sign-ins in progress'],
        ['mfa_recovery_codes', 'Hashed one-time recovery codes'],
      ],
    },
    {
      group: 'Projects and chat',
      tables: [
        ['projects', 'Imported codebases'],
        ['conversations', 'Chat threads'],
        ['conversation_messages', 'Messages in each thread'],
        ['engineering_memories', 'Facts about a project, with evidence'],
      ],
    },
    {
      group: 'Agent work',
      tables: [
        ['agent_jobs', 'Queued and running background jobs'],
        ['pending_patch_proposals', 'Patches waiting for a decision'],
      ],
    },
  ],

  migrations: 11,

  tests: {
    passed: 310,
    skipped: 0,
    date: '26 December 2026',
    facts: [
      ['Code tested', 'Branch release/production, commit 87b568c'],
      ['Environment', 'Python 3.13 and PostgreSQL 16 on Linux'],
      ['Without the test database', '306 pass and 4 PostgreSQL tests are skipped'],
      ['Frontend', '15 further unit tests pass'],
    ],
    covers:
      'The tests cover agent routing, retrieval, patch approval, sandbox commands, project isolation, sign-in, two-step verification and background jobs.',
    caveat:
      'AI model replies and Docker are replaced with stand-ins. The suite checks the logic around them. It does not measure model quality, and it is not a security audit.',
  },

  challenges: [
    {
      problem: 'A bad patch could break the real project.',
      approach: 'The first design wrote the change and rolled it back if tests failed. Now the patch is tested on a separate copy, and the real file is written only after the tests pass.',
    },
    {
      problem: 'An approved patch can be out of date.',
      approach: 'Each proposal stores a hash of the original file and expires after five minutes. If the file has changed, a new proposal is needed.',
    },
    {
      problem: 'Two requests could use the same approval or sign-in code.',
      approach: 'PostgreSQL row locks let only one through. Four tests run competing sign-ins against a real database to check this.',
    },
    {
      problem: 'Changing AI provider halfway through could repeat an action.',
      approach: 'The fallback model is used only if no tool has run yet. After that, the error is shown.',
    },
    {
      problem: 'Agent runs can take minutes.',
      approach: 'The database connection is released while the model works, and background jobs use leases so that a stopped worker’s job can be picked up again.',
    },
  ],

  implemented: [
    'Accounts with two-step verification and recovery codes',
    'Project import, saved conversations and a repository explorer',
    'Dependency, change impact, quality and security checks for Python',
    'Code retrieval with freshness checks',
    'Patch proposals with expiry, approval and tests on a copy',
    'Background job queue with leases and retries',
  ],
  limits: [
    'In the web app, approved patches are applied by hand. Automatic apply exists in the API and needs a separate sandbox host in production.',
    'Specialists give guidance and are chosen by keyword. They do not run as separate agents.',
    'Engineering memory can be saved and searched, but the agent does not read it during chat yet.',
  ],
  planned: [
    'More capable specialist agents',
    'Better dependency and impact analysis',
    'More MCP integrations',
    'Stronger observability and diagnostics',
  ],
};

export const projects = [studyBuddy, inginitron];
