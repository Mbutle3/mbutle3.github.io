import { projectStatuses, type ProjectDocument, type ProjectStatus } from '../../../content/models';

export interface ProjectFilters {
  query: string;
  technology: string;
  category: string;
  status: string;
}

export function filterProjects(
  projects: readonly ProjectDocument[],
  filters: ProjectFilters,
): ProjectDocument[] {
  const terms = filters.query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 0);

  return projects.filter((project) => {
    if (filters.technology && !project.stack.includes(filters.technology)) return false;
    if (filters.category && project.category !== filters.category) return false;
    if (filters.status && project.status !== filters.status) return false;
    if (terms.length === 0) return true;
    const haystack = [
      project.title,
      project.description,
      project.category ?? '',
      project.status,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

export function projectFilterOptions(projects: readonly ProjectDocument[]): {
  technologies: string[];
  categories: string[];
  statuses: ProjectStatus[];
} {
  const technologies = [...new Set(projects.flatMap((project) => [...project.stack]))].sort((a, b) =>
    a.localeCompare(b),
  );
  const categories = [
    ...new Set(projects.flatMap((project) => (project.category ? [project.category] : []))),
  ].sort((a, b) => a.localeCompare(b));
  const present = new Set(projects.map((project) => project.status));
  const statuses = projectStatuses.filter((status) => present.has(status));
  return { technologies, categories, statuses };
}
