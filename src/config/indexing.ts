import indexingData from './indexing.json';

export interface ContentRoute {
  collection: string;
  prefix: string;
}

export const contentRoutes: readonly ContentRoute[] = indexingData.routes;

export function contentPath(collection: string, slug: string): string | null {
  const route = contentRoutes.find((item) => item.collection === collection);
  if (!route) return null;
  return `${route.prefix}/${slug}`;
}
