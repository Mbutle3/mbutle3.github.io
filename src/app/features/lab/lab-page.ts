import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentPath } from '../../../config/indexing';
import { experiments } from '../../../content/registry';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-lab-page',
  imports: [SectionPage, RouterLink],
  template: `
    <app-section-page
      eyebrow="Experiments"
      title="Engineering Lab"
      summary="Interactive studies that run in the browser. A simulation is not a production distributed system, and each experiment says so."
    >
      @if (experiments.length === 0) {
        <div class="panel grid overflow-hidden md:grid-cols-[16rem_minmax(0,1fr)]">
          <svg viewBox="0 0 320 240" class="h-full min-h-40 w-full bg-elevated" aria-hidden="true">
            <path d="M28 180h264M48 40v168" fill="none" stroke="var(--line)" stroke-width="1.5" />
            <path
              d="M48 150c28-8 40-62 68-62s36 78 68 70 40-90 76-96"
              fill="none"
              stroke="var(--accent)"
              stroke-width="3"
              stroke-linecap="round"
            />
            <circle cx="116" cy="88" r="4" fill="var(--ink)" />
            <circle cx="184" cy="158" r="4" fill="var(--ink)" />
            <circle cx="260" cy="62" r="4" fill="var(--accent)" />
          </svg>
          <div class="p-6">
            <p class="font-display text-xl tracking-tight">No experiments published</p>
            <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
              Experiments will appear here as browser simulations. None are published yet. Execution controls are added with a working simulation, not as placeholders.
            </p>
          </div>
        </div>
      } @else {
        <ol class="grid gap-4 md:grid-cols-2">
          @for (experiment of experiments; track experiment.slug) {
            <li class="panel p-5">
              <p class="text-sm text-ink-soft">Simulation · {{ experiment.category }}</p>
              @if (href(experiment.slug); as path) {
                <h2 class="mt-2 font-display text-xl">
                  <a [routerLink]="path" class="card-link">{{ experiment.title }}</a>
                </h2>
                <a [routerLink]="path" class="btn btn-primary mt-4">Open experiment</a>
              } @else {
                <h2 class="mt-2 font-display text-xl">{{ experiment.title }}</h2>
                <p class="mt-3 text-sm text-ink-soft">No interactive workspace is published for this experiment yet.</p>
              }
              <p class="mt-3 text-sm leading-relaxed text-ink-soft">{{ experiment.description }}</p>
            </li>
          }
        </ol>
      }
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabPage {
  protected readonly experiments = experiments;

  protected href(slug: string): string | null {
    return contentPath('experiments', slug);
  }
}
