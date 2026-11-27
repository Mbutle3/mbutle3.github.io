import { ActivatedRouteSnapshot } from '@angular/router';
import { projects } from '../../../content/manifest.generated';
import type { ProjectDocument } from '../../../content/models';

export function projectBySlug(slug: string | null | undefined): ProjectDocument | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

export function projectPageTitle(route: ActivatedRouteSnapshot): string {
  return projectBySlug(route.paramMap.get('slug'))?.title ?? 'Page not found';
}

export function projectPageDescription(route: ActivatedRouteSnapshot): string {
  return (
    projectBySlug(route.paramMap.get('slug'))?.description ??
    'The requested project is not published on this site.'
  );
}

export function prerenderParamsFor(documents: readonly { slug: string }[]): Record<string, string>[] {
  return documents.map((document) => ({ slug: document.slug }));
}

export function projectPrerenderParams(): Promise<Record<string, string>[]> {
  return Promise.resolve(prerenderParamsFor(projects));
}
