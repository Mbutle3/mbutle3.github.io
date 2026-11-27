import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyState } from '../../shared/ui/empty-state';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-lab-page',
  imports: [SectionPage, EmptyState],
  template: `
    <app-section-page
      eyebrow="Experiments"
      title="Engineering Lab"
      summary="Interactive studies that run in the browser. A simulation is not a production distributed system, and each experiment will say so."
    >
      <app-empty-state
        label="No experiments published"
        message="Experiments will appear here as browser simulations. None are published yet."
      />
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabPage {}
