import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyState } from '../../shared/ui/empty-state';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-projects-page',
  imports: [SectionPage, EmptyState],
  template: `
    <app-section-page
      eyebrow="Case studies"
      title="Projects"
      summary="Each project page will cover the problem, architecture, decisions, trade-offs, and what the work taught."
    >
      <app-empty-state
        label="No projects published"
        message="No case studies have been published."
      />
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsPage {}
