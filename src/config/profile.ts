export interface Competency {
  name: string;
  group: string;
}

export interface TimelineItem {
  start: string;
  end: string | null;
  title: string;
  organization: string;
  summary: string;
  achievements?: readonly string[];
}

export function formatSpan(start: string, end: string | null): string {
  return end ? `${start}–${end}` : `${start}–Present`;
}

export interface Credential {
  name: string;
  issuer: string;
  year: string | null;
}

export interface CompetencyGroup {
  group: string;
  names: string[];
}

export function groupCompetencies(items: readonly Competency[]): CompetencyGroup[] {
  const groups: CompetencyGroup[] = [];
  for (const item of items) {
    const existing = groups.find((group) => group.group === item.group);
    if (existing) {
      existing.names.push(item.name);
    } else {
      groups.push({ group: item.group, names: [item.name] });
    }
  }
  return groups;
}

export const profile = {
  competencies: [
    { name: 'C#', group: 'Languages' },
    { name: 'TypeScript', group: 'Languages' },
    { name: 'JavaScript', group: 'Languages' },
    { name: 'Python', group: 'Languages' },
    { name: 'SQL', group: 'Languages' },
    { name: '.NET', group: 'Platforms' },
    { name: 'ASP.NET Core', group: 'Platforms' },
    { name: 'Angular', group: 'Platforms' },
    { name: 'Cloud computing', group: 'Delivery' },
    { name: 'Enterprise application development', group: 'Delivery' },
    { name: 'CI/CD and DevOps', group: 'Delivery' },
  ] satisfies Competency[],
  interests: [
    'Software architecture',
    'Distributed systems',
    'Data structures and algorithms',
    'Mathematics',
    'Computer science theory',
    'Backend engineering',
    'Cloud engineering',
    'System design',
    'Security',
    'Performance optimization',
    'Applied artificial intelligence',
  ],
  employment: [] as TimelineItem[],
  education: [] as TimelineItem[],
  certifications: [] as Credential[],
  objectives: [] as string[],
};
