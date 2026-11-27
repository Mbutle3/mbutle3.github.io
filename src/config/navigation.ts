export interface NavItem {
  path: string;
  label: string;
  title: string;
  description: string;
  primary: boolean;
}

export const navigation = [
  {
    path: '/',
    label: 'Home',
    title: 'Home',
    description: 'Engineering notes, project write-ups, and browser-based experiments.',
    primary: true,
  },
  {
    path: '/about',
    label: 'About',
    title: 'About',
    description: 'Professional background, technical competencies, and engineering interests.',
    primary: true,
  },
  {
    path: '/projects',
    label: 'Projects',
    title: 'Projects',
    description: 'Case studies covering architecture, trade-offs, and lessons from software projects.',
    primary: true,
  },
  {
    path: '/lab',
    label: 'Lab',
    title: 'Lab',
    description: 'Browser-based experiments and simulations for algorithms, systems, and mathematics.',
    primary: true,
  },
  {
    path: '/blog',
    label: 'Blog',
    title: 'Blog',
    description: 'Technical articles on software engineering, systems, and mathematics.',
    primary: true,
  },
  {
    path: '/notes',
    label: 'Notes',
    title: 'Notes',
    description: 'Short references for concepts, patterns, and engineering lessons.',
    primary: true,
  },
  {
    path: '/resume',
    label: 'Résumé',
    title: 'Résumé',
    description: 'Professional summary, experience, education, and technical skills.',
    primary: true,
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact',
    description: 'Public professional contact paths, including GitHub and the résumé.',
    primary: false,
  },
] as const satisfies readonly NavItem[];

export const primaryNavigation = navigation.filter((item) => item.primary);

export const segmentLabels: Readonly<Record<string, string>> = Object.fromEntries(
  navigation.filter((item) => item.path !== '/').map((item) => [item.path.slice(1), item.label]),
);
