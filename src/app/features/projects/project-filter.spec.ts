import type { ProjectDocument } from '../../../content/models';
import { filterProjects, projectFilterOptions } from './project-filter';

const projects: ProjectDocument[] = [
  {
    slug: 'library-record',
    title: 'Library record',
    description: 'Test-only case study',
    status: 'completed',
    category: 'Library',
    stack: ['TypeScript', 'Angular'],
  },
  {
    slug: 'service-record',
    title: 'Service record',
    description: 'Another test-only case study',
    status: 'in-progress',
    category: 'Service',
    stack: ['C#'],
  },
];

describe('filterProjects', () => {
  const all = { query: '', technology: '', category: '', status: '' };

  it('filters by technology, category, and status', () => {
    expect(filterProjects(projects, { ...all, technology: 'Angular' }).map((item) => item.slug)).toEqual([
      'library-record',
    ]);
    expect(filterProjects(projects, { ...all, category: 'Service' }).map((item) => item.slug)).toEqual([
      'service-record',
    ]);
    expect(filterProjects(projects, { ...all, status: 'completed' }).map((item) => item.slug)).toEqual([
      'library-record',
    ]);
  });

  it('matches every search term', () => {
    expect(filterProjects(projects, { ...all, query: 'typescript library' }).map((item) => item.slug)).toEqual([
      'library-record',
    ]);
    expect(filterProjects(projects, { ...all, query: 'missing' })).toEqual([]);
  });

  it('builds filter options from the published records', () => {
    expect(projectFilterOptions(projects)).toEqual({
      technologies: ['Angular', 'C#', 'TypeScript'],
      categories: ['Library', 'Service'],
      statuses: ['in-progress', 'completed'],
    });
  });
});
