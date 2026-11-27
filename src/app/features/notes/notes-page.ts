import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyState } from '../../shared/ui/empty-state';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-notes-page',
  imports: [SectionPage, EmptyState],
  template: `
    <app-section-page
      eyebrow="Reference"
      title="Engineering notes"
      summary="Short references for concepts, patterns, language features, and lessons. These are notes, not essays."
    >
      <app-empty-state
        label="No notes published"
        message="No notes have been published."
      />
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotesPage {}
