import type { ArticleDocument, ExperimentDocument, ProjectDocument } from '../../../content/models';

export function featuredProjects(projects: readonly ProjectDocument[]): ProjectDocument[] {
  return projects.filter((project) => project.featured === true);
}

export function recentArticles(
  articles: readonly ArticleDocument[],
  limit = 3,
): ArticleDocument[] {
  return [...articles]
    .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title))
    .slice(0, limit);
}

export function featuredExperiments(
  experiments: readonly ExperimentDocument[],
  limit = 3,
): ExperimentDocument[] {
  return experiments
    .filter((experiment) => experiment.status === 'in-progress' || experiment.status === 'complete')
    .slice(0, limit);
}
