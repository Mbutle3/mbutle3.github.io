import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { projectPrerenderParams } from './features/projects/project-route';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: projectPrerenderParams,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
