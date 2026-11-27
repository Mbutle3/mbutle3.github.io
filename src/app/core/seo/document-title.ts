import { site } from '../../../config/site.config';

export interface RouteDataNode {
  data: object;
  firstChild: RouteDataNode | null;
}

export function formatDocumentTitle(pageTitle: string | undefined): string {
  if (!pageTitle || pageTitle === 'Home') {
    return `${site.name} · ${site.siteName}`;
  }
  return `${pageTitle} · ${site.name}`;
}

export function canonicalUrl(routerUrl: string): string {
  const path = routerUrl.split('?')[0]?.split('#')[0] ?? '/';
  if (path === '' || path === '/') return `${site.url}/`;
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export function descriptionFromRoute(route: RouteDataNode | null): string {
  let description: string = site.description;
  let current = route;
  while (current) {
    const value = (current.data as { description?: unknown }).description;
    if (typeof value === 'string' && value.trim().length > 0) {
      description = value;
    }
    current = current.firstChild;
  }
  return description;
}
