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
        <app-empty-state label="No articles published" message="No articles have been published." />
      } @else {
        <ol class="border-y border-line">
          @for (article of articles; track article.slug) {
            <li class="border-b border-line py-5 last:border-b-0">
              @if (href(article.slug); as path) {
                <a [routerLink]="path" class="content-link">{{ article.title }}</a>
              } @else {
                <p>{{ article.title }}</p>
              }
              <p class="mt-1 font-mono text-xs text-ink-faint">
                {{ article.published }} · {{ article.category }}
              </p>
              <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ article.description }}</p>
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
