import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyState } from '../../shared/ui/empty-state';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-blog-page',
  imports: [SectionPage, EmptyState],
  template: `
    <app-section-page
      eyebrow="Writing"
      title="Blog"
      summary="Longer technical articles, rendered from Markdown, with mathematics, diagrams, and highlighted code."
    >
      <app-empty-state
        label="No articles published"
        message="No articles have been published."
      />
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogPage {}
