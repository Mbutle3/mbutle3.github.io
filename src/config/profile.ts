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
  if (item.end) return item.end;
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

const employment = 'Named in an employment description on the résumé.';
const exposure =
  'Named while supporting delivery, testing, or deployment. Not a claimed infrastructure specialty.';
const listed = 'Listed in the résumé skills section, and not repeated in a role description.';
const product = 'Named in a personal project on the résumé, not in an employment description.';

export const profile = {
  biography: [
    'I am a software engineer at Wells Fargo in Charlotte, North Carolina, and a computer science graduate of North Carolina Agricultural and Technical State University.',
    'Since July 2024 I have built and supported financial systems with C#, .NET, Angular, SQL Server, and Azure. Before that I interned at Cigna Healthcare, Apex Analytix, and Marathon Petroleum.',
    'I am interested in how software works beyond a framework. I study algorithms, object-oriented design, concurrency, distributed systems, mathematics, and software architecture.',
    'Engineering Lab is where I document that study and the software I build, including Constantime.',
  ],
  experienceNote:
    'Titles, dates, and bullets follow the original résumé PDF. This page does not add results that PDF does not state.',
  competencies: [
    { name: 'C#', group: 'Languages in employment', note: employment },
    { name: 'TypeScript', group: 'Languages in employment' },
    { name: 'JavaScript', group: 'Languages in employment' },
    { name: 'Java', group: 'Languages in employment' },
    { name: 'SQL', group: 'Languages in employment' },
    { name: 'HTML', group: 'Languages in employment' },
    { name: 'CSS', group: 'Languages in employment' },
    { name: 'Python', group: 'Languages listed on the résumé', note: listed },
    { name: '.NET', group: 'Application engineering', note: employment },
    { name: 'ASP.NET Core', group: 'Application engineering' },
    { name: 'Entity Framework', group: 'Application engineering' },
    { name: 'LINQ', group: 'Application engineering' },
    { name: 'Angular', group: 'Application engineering' },
    { name: 'React', group: 'Application engineering' },
    { name: 'Kafka', group: 'Application engineering' },
    { name: 'SQL Server', group: 'Application engineering' },
    { name: 'Microsoft Azure', group: 'Delivery and infrastructure', note: exposure },
    { name: 'Amazon Web Services', group: 'Delivery and infrastructure' },
    { name: 'Azure Kubernetes Service', group: 'Delivery and infrastructure' },
    { name: 'OpenShift', group: 'Delivery and infrastructure' },
    { name: 'Helm', group: 'Delivery and infrastructure' },
    { name: 'HashiCorp Vault', group: 'Delivery and infrastructure' },
    { name: 'Liquibase', group: 'Delivery and infrastructure' },
    { name: 'Playwright', group: 'Delivery and infrastructure' },
    { name: 'PostgreSQL', group: 'Also listed on the résumé', note: listed },
    { name: 'MongoDB', group: 'Also listed on the résumé' },
    { name: 'Firebase', group: 'Also listed on the résumé' },
    { name: 'Docker', group: 'Also listed on the résumé' },
    { name: 'Kubernetes', group: 'Also listed on the résumé' },
    { name: 'Terraform', group: 'Also listed on the résumé' },
    { name: 'Jenkins', group: 'Also listed on the résumé' },
    { name: 'Harness', group: 'Also listed on the résumé' },
    { name: 'Splunk', group: 'Also listed on the résumé' },
    { name: 'AppDynamics', group: 'Also listed on the résumé' },
    { name: 'React Native', group: 'Also listed on the résumé' },
    { name: 'Git', group: 'Also listed on the résumé' },
    { name: 'GitHub', group: 'Also listed on the résumé' },
    { name: 'Next.js', group: 'Personal products', note: product },
    { name: 'Supabase', group: 'Personal products' },
    { name: 'Vite', group: 'Personal products' },
    { name: 'Node.js', group: 'Personal products' },
    { name: 'Express', group: 'Personal products' },
    { name: 'FastAPI', group: 'Personal products' },
    { name: 'Stripe', group: 'Personal products' },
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
      start: 'July 2024',
      end: null,
      current: true,
      title: 'Software Engineer',
      organization: publicIdentity.employer,
      location: 'Charlotte, North Carolina',
      summary: 'Building and supporting financial systems with C#, .NET, Angular, and SQL Server.',
      achievements: [
        'Built and supported business-critical financial systems using C#, .NET Core, Angular, TypeScript, HTML, CSS, SQL Server, Entity Framework, LINQ, and Azure, supporting millions of dollars in daily transaction activity and thousands of internal users.',
        'Modernized legacy services and batch applications from .NET Framework 4.8 and .NET 8 environments to .NET 10, resolving compatibility and security issues while migrating critical workloads and microservices without disrupting existing business processes.',
        'Designed an event-driven Kafka and Azure Blob ingestion workflow that deserialized financial messages into SQL staging tables and enforced processing-order guarantees to protect downstream data integrity.',
        'Refactored and expanded Playwright automation with HyperExecute and Allure reporting, adding secure credential handling, trace diagnostics, and reusable test patterns to expand regression coverage and make failures easier to diagnose before release.',
        'Supported application deployment and integration across Azure AKS and OpenShift OCP, resolving Helm, Vault, certificate, and environment issues with kubectl and Azure Cloud Shell to unblock UAT and integration testing and maintain release readiness.',
        'Implemented Liquibase changelogs with rerunnable SQL deployment scripts and rollback packages across Dev and UAT, standardizing database releases and reducing risk from manual or inconsistent schema changes.',
      ],
    },
    {
      start: 'May 2023',
      end: 'August 2023',
      title: 'Software Engineer (Intern)',
      organization: 'Cigna Healthcare',
      location: 'Austin, Texas',
      summary: 'Internship on pharmacy applications.',
      achievements: [
        'Delivered micro-frontend, API, and cloud improvements across five pharmacy applications using React, Java, JavaScript, SQL, AWS, and Agile delivery practices.',
      ],
    },
    {
      start: 'May 2022',
      end: 'August 2022',
      title: 'AI Engineer (Intern)',
      organization: 'Cigna Healthcare',
      location: 'Bloomfield, Connecticut',
      summary: 'Internship on an IT support chatbot.',
      achievements: [
        'Developed a Kore.ai chatbot that automated Tier-1 IT support and reduced average response time by 50%, then used SmartAssist workflow analytics to improve chatbot accuracy by 15%.',
      ],
    },
    {
      start: 'May 2021',
      end: 'January 2022',
      title: 'Software Engineer (Intern)',
      organization: 'Apex Analytix',
      location: 'Greensboro, North Carolina',
      summary: 'Internship on full-stack enterprise applications.',
      achievements: [
        'Designed, developed, and maintained full-stack enterprise applications using C#, .NET Core, .NET Framework, ASP.NET MVC, SQL, Entity Framework, WPF, and WinForms for internal and customer-facing workflows.',
      ],
    },
    {
      start: 'January 2021',
      end: 'May 2021',
      title: 'Software Engineer (Intern)',
      organization: 'Marathon Petroleum Corp.',
      location: 'Findlay, Ohio',
      summary: 'Internship on enterprise applications for logistics and operations.',
      achievements: [
        'Developed C# and .NET Core enterprise applications and SQL Server data workflows supporting logistics and operational teams in an Agile development environment.',
      ],
    },
  ] satisfies TimelineItem[],
  education: [
    {
      start: null,
      end: 'May 2024',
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
