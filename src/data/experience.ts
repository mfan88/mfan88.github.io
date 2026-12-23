// Edit this file to update the Experience section on the home page.
export interface Role {
  title: string;
  org: string;
  kind?: string;       // e.g. internship, freelance
  period: string;
  detail: string;
  tools: string;
  href?: string;       // case study on this site, if there is one
}

export const roles: Role[] = [
  {
    title: 'Founder',
    org: 'fenna.tech',
    period: 'Jul 2026 to now',
    detail: 'I design, build and ship practical software for clinics and caregivers. Three products so far: the Upload Portal, NavigateMyDay and kineō.',
    tools: 'TypeScript, Swift, Next.js, React Native, Postgres',
    href: '/work/kineo/',
  },
  {
    title: 'Software Consultant',
    org: 'Developmental Disabilities Association',
    kind: 'freelance',
    period: 'Jul 2026 to now',
    detail: 'Worked with physiotherapists and administrators to build a portal that sends parents’ videos straight to SharePoint. Getting each video is now about 6× faster.',
    tools: 'TypeScript, Next.js, Microsoft 365',
    href: '/work/upload-portal/',
  },
  {
    title: 'Machine Learning Researcher',
    org: 'Western Formula Racing',
    period: 'Jan to May 2026',
    detail: 'Machine learning research in Python for Western University’s student race team.',
    tools: 'Python, machine learning',
  },
  {
    title: 'Data Acquisition Software Engineer',
    org: 'Western Formula Racing',
    period: 'Sep 2025 to Jan 2026',
    detail: 'Built TypeScript and React components for the data acquisition subsystem.',
    tools: 'TypeScript, React',
  },
  {
    title: 'Software Engineer',
    org: 'Veloce',
    kind: 'internship in Riga',
    period: 'Jul to Sep 2025',
    detail: 'Built quoting features for a client’s Salesforce platform. Bulk editing made changing line items about 3× faster.',
    tools: 'Salesforce CPQ, Angular, CSS',
    href: '/work/veloce/',
  },
];
