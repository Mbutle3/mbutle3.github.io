import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentPath } from '../../../config/indexing';
import { articles } from '../../../content/registry';
import { EmptyState } from '../../shared/ui/empty-state';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-blog-page',
  imports: [SectionPage, EmptyState, RouterLink],
  template: `
    <app-section-page
      eyebrow="Writing"
      title="Blog"
      summary="Longer technical articles. Mathematics, diagrams, and highlighted code are added with the publishing pipeline."
    >
      @if (articles.length === 0) {
        <app-empty-state
          label="No articles published"
          message="Essays will be listed here after they are published."
        />
      } @else {
        <ol class="grid gap-4">
          @for (article of articles; track article.slug) {
            <li class="panel p-5">
              <p class="text-sm text-ink-soft">{{ article.published }} · {{ article.category }}</p>
              @if (href(article.slug); as path) {
                <h2 class="mt-2 font-display text-xl">
                  <a [routerLink]="path" class="card-link">{{ article.title }}</a>
                </h2>
              } @else {
                <h2 class="mt-2 font-display text-xl">{{ article.title }}</h2>
              }
              <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ article.description }}</p>
              @if (article.tags.length > 0) {
                <ul class="mt-3 flex flex-wrap gap-2">
                  @for (tag of article.tags; track tag) {
                    <li class="badge">{{ tag }}</li>
                  }
                </ul>
              }
            </li>
          }
        </ol>
      }
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogPage {
  protected readonly articles = [...articles].sort(
    (a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title),
  );

  protected href(slug: string): string | null {
    return contentPath('articles', slug);
  }
}
