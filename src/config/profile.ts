import { publicIdentity } from './profile-identity';

export interface Competency {
  name: string;
  group: string;
  note?: string;
}

export interface TimelineItem {
  start: string | null;
  end: string | null;
  current?: boolean;
  title: string;
  organization: string;
  location?: string;
  summary: string;
  achievements?: readonly string[];
}

export function formatSpan(item: Pick<TimelineItem, 'start' | 'end' | 'current'>): string {
  if (item.start && item.end) return `${item.start}–${item.end}`;
  if (item.start && item.current) return `${item.start}–Present`;
  if (item.start) return item.start;
  if (item.current) return 'Present';
  return '';
}

export interface Credential {
  name: string;
  issuer: string;
  year: string | null;
  url?: string | null;
  expires?: string | null;
}

export interface CompetencyGroup {
  group: string;
  note: string | null;
  names: string[];
}

export interface ExplorationArea {
  title: string;
  topics: readonly string[];
}

export interface Principle {
  title: string;
  summary: string;
}

export function groupCompetencies(items: readonly Competency[]): CompetencyGroup[] {
  const groups: CompetencyGroup[] = [];
  for (const item of items) {
    const existing = groups.find((group) => group.group === item.group);
    if (existing) {
      existing.names.push(item.name);
    } else {
      groups.push({ group: item.group, note: item.note ?? null, names: [item.name] });
    }
  }
  return groups;
}

const professional = 'Professional work';
const exposure = 'Professional exposure, not a claimed specialty';
const academic = 'Academic study and ongoing practice';

export const profile = {
  biography: [
    'I am a software engineer and a computer science graduate of North Carolina Agricultural and Technical State University.',
    'My work at Wells Fargo has exposed me to enterprise software development, application modernization, cloud technologies, automated delivery, and the constraints of maintaining software in a large organization.',
    'I am interested in how software works beyond a framework. I am strengthening my knowledge of algorithms, object-oriented design, concurrency, distributed systems, mathematics, and software architecture.',
    'Effective engineering holds theoretical understanding and practical implementation together. Engineering Lab is where I document that work and turn concepts into software.',
  ],
  experienceNote:
    'Across these roles I have been exposed to enterprise application development, C# and .NET, Angular, TypeScript and JavaScript, REST APIs, application modernization, cloud infrastructure, containerized environments, continuous integration and delivery, application monitoring, and collaborative development. Achievement-level detail can be added from a résumé later. Dates are omitted until they are verified.',
  competencies: [
    { name: 'C#', group: 'Programming Languages', note: professional },
    { name: 'Python', group: 'Programming Languages', note: professional },
    { name: 'TypeScript', group: 'Programming Languages', note: professional },
    { name: 'JavaScript', group: 'Programming Languages', note: professional },
    { name: 'SQL', group: 'Programming Languages', note: professional },
    { name: '.NET', group: 'Backend Engineering', note: `${professional}. Design patterns are also an active area of study.` },
    { name: 'ASP.NET Core', group: 'Backend Engineering', note: professional },
    { name: 'REST APIs', group: 'Backend Engineering', note: professional },
    { name: 'Object-oriented programming', group: 'Backend Engineering', note: professional },
    { name: 'Software design patterns', group: 'Backend Engineering', note: professional },
    { name: 'Angular', group: 'Frontend Engineering', note: professional },
    { name: 'TypeScript', group: 'Frontend Engineering', note: professional },
    { name: 'HTML', group: 'Frontend Engineering', note: professional },
    { name: 'CSS', group: 'Frontend Engineering', note: professional },
    { name: 'Microsoft Azure', group: 'Cloud and Infrastructure', note: exposure },
    { name: 'Azure Kubernetes Service', group: 'Cloud and Infrastructure', note: exposure },
    { name: 'Kubernetes', group: 'Cloud and Infrastructure', note: exposure },
    { name: 'OpenShift', group: 'Cloud and Infrastructure', note: exposure },
    { name: 'Docker', group: 'Cloud and Infrastructure', note: exposure },
    { name: 'Helm', group: 'Cloud and Infrastructure', note: exposure },
    { name: 'Terraform', group: 'Cloud and Infrastructure', note: exposure },
    { name: 'Git', group: 'DevOps and Software Delivery', note: exposure },
    { name: 'GitHub', group: 'DevOps and Software Delivery', note: exposure },
    { name: 'GitHub Actions', group: 'DevOps and Software Delivery', note: exposure },
    { name: 'Jenkins', group: 'DevOps and Software Delivery', note: exposure },
    { name: 'Harness', group: 'DevOps and Software Delivery', note: exposure },
    { name: 'CI/CD pipelines', group: 'DevOps and Software Delivery', note: exposure },
    { name: 'Splunk', group: 'Monitoring and Observability', note: exposure },
    { name: 'AppDynamics', group: 'Monitoring and Observability', note: exposure },
    { name: 'Data structures', group: 'Computer Science', note: academic },
    { name: 'Algorithms', group: 'Computer Science', note: academic },
    { name: 'Algorithmic complexity', group: 'Computer Science', note: academic },
    { name: 'Object-oriented design', group: 'Computer Science', note: academic },
    { name: 'Problem-solving', group: 'Computer Science', note: academic },
  ] satisfies Competency[],
  exploration: [
    {
      title: 'Applied Software Engineering',
      topics: [
        'Advanced C# and .NET',
        'Object-oriented design',
        'Design patterns',
        'Concurrency and parallelism',
        'Asynchronous programming',
        'API architecture',
        'Performance optimization',
      ],
    },
    {
      title: 'Computer Science',
      topics: [
        'Data structures and algorithms',
        'Algorithm analysis',
        'Computational complexity',
        'Operating systems',
        'Database internals',
        'Computer networking',
      ],
    },
    {
      title: 'Mathematics',
      topics: [
        'Algebra',
        'Discrete mathematics',
        'Mathematical logic',
        'Calculus',
        'Linear algebra',
        'Probability and statistics',
      ],
    },
    {
      title: 'Systems Engineering',
      topics: [
        'Distributed systems',
        'System design',
        'Message queues',
        'Caching',
        'Load balancing',
        'Fault tolerance',
        'Scalability',
        'Cloud architecture',
      ],
    },
  ] satisfies ExplorationArea[],
  principles: [
    {
      title: 'Fundamentals before abstractions',
      summary: 'Understanding the mechanisms underneath a framework leads to better engineering decisions.',
    },
    {
      title: 'Theory through implementation',
      summary: 'Computer science and mathematics become more useful when they are translated into working software.',
    },
    {
      title: 'Simplicity before complexity',
      summary: 'Prefer a solution the next engineer can understand over architecture that exists only to look sophisticated.',
    },
    {
      title: 'Continuous improvement',
      summary: 'The work gets better through steady learning, experimentation, and revision.',
    },
    {
      title: 'Evidence over claims',
      summary:
        'Working implementations, tests, documentation, and measured results matter more than unsupported claims of skill.',
    },
  ] satisfies Principle[],
  employment: [
    {
      start: null,
      end: null,
      current: false,
      title: 'Technology Analyst, Software Engineering Development Program',
      organization: publicIdentity.employer,
      summary:
        'Earlier role in the software engineering development program at Wells Fargo, before the current software engineering position. Financial services.',
    },
    {
      start: null,
      end: null,
      current: true,
      title: 'Software Engineer',
      organization: publicIdentity.employer,
      summary: 'Current software engineering role in financial services and enterprise technology.',
    },
  ] satisfies TimelineItem[],
  education: [
    {
      start: null,
      end: null,
      title: 'Bachelor of Science in Computer Science',
      organization: publicIdentity.school,
      location: publicIdentity.schoolLocation,
      summary: '',
    },
  ] satisfies TimelineItem[],
  certifications: publicIdentity.credentials satisfies Credential[],
  objectives: [
    'Grow into an engineer who can design, implement, and lead the development of reliable and scalable software systems.',
  ],
};
