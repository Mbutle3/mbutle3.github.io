import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { segmentLabels } from '../../../config/navigation';
import { projects } from '../../../content/registry';
import { buildBreadcrumbs } from '../../core/navigation/breadcrumbs';

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  template: `
    @if (crumbs().length > 0) {
      <nav aria-label="Breadcrumb" class="mx-auto w-full max-w-6xl px-6 pt-6">
        <ol class="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-faint">
          @for (crumb of crumbs(); track crumb.path; let last = $last) {
            <li class="flex items-center gap-2">
              @if (last) {
                <span aria-current="page" class="text-ink-soft">{{ crumb.label }}</span>
              } @else {
                <a [routerLink]="crumb.path" class="content-link">{{ crumb.label }}</a>
                <span aria-hidden="true">/</span>
              }
            </li>
          }
        </ol>
      </nav>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Breadcrumbs {
  private readonly router = inject(Router);
  private readonly labels: Readonly<Record<string, string>> = {
    ...segmentLabels,
    ...Object.fromEntries(projects.map((project) => [project.slug, project.title])),
  };

  protected readonly crumbs = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => buildBreadcrumbs(event.urlAfterRedirects, this.labels)),
    ),
    { initialValue: buildBreadcrumbs(this.router.url, this.labels) },
  );
}
