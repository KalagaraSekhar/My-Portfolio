// Only entries with confirmed: true appear on the site.
// verifyUrl opens the issuer's own check page. fileUrl opens a copy of the
// certificate, for credentials that have no public check page.
//
// Names and dates were read from the certificates in your public GitHub
// repositories, and the Oracle entry from Oracle's badge page.

const github = 'https://github.com/KalagaraSekhar';

export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'July 2026',
    note: 'Valid until July 2029',
    verifyUrl: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/996f52b4d83948079aba33cb0059a60d',
    confirmed: true,
  },
  {
    // Oracle's own title for the Agentic AI Foundations Associate credential.
    name: 'Oracle Agentic AI Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'October 2026',
    note: 'Valid until October 2028',
    verifyUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=1BA75A05621502AD8EE61F96746E9550CD0C0F6FDC713EA2518C20D043335741',
    confirmed: true,
  },
  {
    name: 'Google AI Professional Certificate',
    issuer: 'Google, through Coursera',
    date: 'August 2026',
    note: 'Seven courses',
    verifyUrl: 'https://coursera.org/verify/professional-cert/K0OUQNG4H2AK',
    confirmed: true,
  },
  {
    name: 'Siemens Data Science Master Virtual Internship',
    issuer: 'AICTE and EduSkills, supported by Siemens',
    date: 'June to August 2026',
    note: 'Eight weeks',
    verifyUrl: 'https://certificate.eduskillsfoundation.org/verify/4130a92a98e98c3cc66d/4130a92a98e98c3cc66d',
    confirmed: true,
  },
];

export const certificationGroups = [
  {
    title: 'RapidMiner certifications',
    issuer: 'Altair RapidMiner',
    fileUrl: `${github}/Siemens-Data-Science-Master-Virtual-Internship/tree/main/Certifications`,
    items: [
      { name: 'Machine Learning Master' },
      { name: 'Data Engineering Master' },
      { name: 'Applications & Use Cases Master' },
      { name: 'Platform Administration Master' },
      { name: 'Machine Learning Professional' },
      { name: 'Data Engineering Professional' },
      { name: 'Applications & Use Cases Professional' },
    ],
  },
  {
    title: 'Cisco Networking Academy',
    issuer: 'Course completions',
    fileUrl: `${github}/Cisco-Networking-Academy-Certifications/tree/main/Certificates`,
    items: [
      { name: 'Apply AI: Analyze Customer Reviews', date: 'July 2026' },
      { name: 'Data Analytics Essentials', date: 'June 2026' },
      { name: 'Introduction to Modern AI', date: 'June 2026' },
      { name: 'Operating Systems Basics', date: 'November 2025' },
    ],
  },
];

export const achievements = [
  { result: 'Advanced to the external round', event: 'Smart India Hackathon 2026' },
  { result: 'Selected for the second round', event: 'Guidewire DevTrails University Hackathon 2026' },
];
