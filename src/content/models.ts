import schema from './schema.json';

export const articleCategories = schema.articleCategories;
export const experimentCategories = schema.experimentCategories;
export const projectCategories = schema.projectCategories;
export const projectStatuses = schema.projectStatuses;
export const experimentStatuses = schema.experimentStatuses;

export type ArticleCategory = (typeof articleCategories)[number];
export type ExperimentCategory = (typeof experimentCategories)[number];
export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectStatus = (typeof projectStatuses)[number];
export type ExperimentStatus = (typeof experimentStatuses)[number];

export const projectStatusLabels: Record<string, string> = {
  idea: 'Idea',
  'in-progress': 'In progress',
  live: 'Live',
  completed: 'Completed',
  archived: 'Archived',
};

export interface ArticleDocument {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  tags: readonly string[];
  published: string;
  updated?: string;
}

export interface NoteDocument {
  slug: string;
  title: string;
  description: string;
  topic: string;
  tags: readonly string[];
}

export interface ProjectDocument {
  slug: string;
  title: string;
  description: string;
  status: ProjectStatus;
  category?: ProjectCategory;
  stack: readonly string[];
  repository?: string;
  demo?: string;
  featured?: boolean;
  cover?: string;
  coverAlt?: string;
}

export interface ExperimentDocument {
  slug: string;
  title: string;
  description: string;
  category: ExperimentCategory;
  status: ExperimentStatus;
  simulation: true;
  related?: readonly string[];
}
