import type { ArticleDocument, ExperimentDocument, ProjectDocument } from '../../../content/models';
import { featuredExperiments, featuredProjects, recentArticles } from './selections';

const projects: ProjectDocument[] = [
  {
    slug: 'shown',
    title: 'Shown',
    description: 'Featured test record',
    status: 'completed',
    stack: ['C#'],
    featured: true,
  },
  {
    slug: 'hidden',
    title: 'Hidden',
    description: 'Unfeatured test record',
    status: 'idea',
    stack: ['C#'],
    featured: false,
  },
];

const articles: ArticleDocument[] = [
  {
    slug: 'older',
    title: 'Older',
    description: 'Earlier note',
    category: 'Algorithms',
    tags: [],
    published: '2026-01-01',
  },
  {
    slug: 'newer',
    title: 'Newer',
    description: 'Later note',
    category: 'Algorithms',
    tags: [],
    published: '2026-06-01',
  },
];

const experiments: ExperimentDocument[] = [
  {
    slug: 'planned',
    title: 'Planned',
    description: 'Not built',
    category: 'Mathematics',
    status: 'planned',
    simulation: true,
  },
  {
    slug: 'ready',
    title: 'Ready',
    description: 'Browser simulation',
    category: 'Mathematics',
    status: 'complete',
    simulation: true,
  },
];

describe('home selections', () => {
  it('keeps featured projects and the newest articles', () => {
    expect(featuredProjects(projects).map((project) => project.slug)).toEqual(['shown']);
    expect(recentArticles(articles).map((article) => article.slug)).toEqual(['newer', 'older']);
  });

  it('features experiments that are running or complete', () => {
    expect(featuredExperiments(experiments).map((experiment) => experiment.slug)).toEqual(['ready']);
  });
});
