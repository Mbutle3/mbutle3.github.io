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
        <div class="tech-grid border border-line px-5 py-8">
          <p class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase">No experiments published</p>
          <p class="mt-2 max-w-2xl text-ink-soft">
            Experiments will appear here as browser simulations. None are published yet. Execution controls are added with a working simulation, not as placeholders.
          </p>
        </div>
      } @else {
        <ol class="border-y border-line">
          @for (experiment of experiments; track experiment.slug) {
            <li class="border-b border-line py-5 last:border-b-0">
              @if (href(experiment.slug); as path) {
                <a [routerLink]="path" class="content-link">{{ experiment.title }}</a>
              } @else {
                <p>{{ experiment.title }}</p>
              }
              <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ experiment.description }}</p>
              <p class="mt-2 font-mono text-xs text-ink-faint">
                Simulation · {{ experiment.category }}
              </p>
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
