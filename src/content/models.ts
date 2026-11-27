export const articleCategories = [
  'Software Engineering',
  'C# and .NET',
  'Angular and TypeScript',
  'Python',
  'Algorithms',
  'Mathematics',
  'System Design',
  'Cloud Engineering',
  'Engineering Notes',
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export const experimentCategories = [
  'Data Structures and Algorithms',
  'Computer Science',
  'Mathematics',
  'Distributed Systems',
  'Backend Engineering',
  'Concurrency',
  'Networking',
  'Databases',
  'Security',
  'Cloud Computing',
  'Artificial Intelligence',
] as const;

export type ExperimentCategory = (typeof experimentCategories)[number];

export const projectStatuses = ['idea', 'in-progress', 'completed', 'archived'] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export const experimentStatuses = ['planned', 'in-progress', 'complete'] as const;
export type ExperimentStatus = (typeof experimentStatuses)[number];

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
  stack: readonly string[];
  repository?: string;
  demo?: string;
  featured?: boolean;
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
