export const navigation = [
  { label: 'Home', section: 'home' },
  { label: 'About', section: 'about', covers: ['focus', 'approach'] },
  { label: 'Skills', section: 'skills', covers: ['projects'] },
  {
    label: 'Profiles',
    children: [
      { label: 'Professional Presence', section: 'presence' },
      { label: 'Coding Profiles', section: 'coding' },
    ],
  },
  {
    label: 'Background',
    covers: ['journey', 'exploring', 'direction'],
    children: [
      { label: 'Experience', section: 'experience' },
      { label: 'Achievements', section: 'achievements' },
      { label: 'Education', section: 'education' },
    ],
  },
  { label: 'Contact', section: 'contact' },
];

// `covers` lists page sections without a link of their own. The header marks
// the item that covers the section on screen.
export const sectionIds = navigation.flatMap((item) => [
  ...(item.section ? [item.section] : []),
  ...(item.covers ?? []),
  ...(item.children ?? []).map((child) => child.section),
]);
