import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentPath } from '../../../config/indexing';
import { notes } from '../../../content/registry';
import { EmptyState } from '../../shared/ui/empty-state';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-notes-page',
  imports: [SectionPage, EmptyState, RouterLink],
  template: `
    <app-section-page
      eyebrow="Reference"
      title="Engineering notes"
      summary="Short references for concepts, patterns, language features, and lessons. These are notes, not essays."
    >
      @if (notes.length === 0) {
        <app-empty-state label="No notes published" message="No notes have been published." />
      } @else {
        <ol class="border-y border-line">
          @for (note of notes; track note.slug) {
            <li class="border-b border-line py-5 last:border-b-0">
              @if (href(note.slug); as path) {
                <a [routerLink]="path" class="content-link">{{ note.title }}</a>
              } @else {
                <p>{{ note.title }}</p>
              }
              <p class="mt-1 font-mono text-xs text-ink-faint">{{ note.topic }}</p>
              <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ note.description }}</p>
            </li>
          }
        </ol>
      }
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotesPage {
  protected readonly notes = notes;

  protected href(slug: string): string | null {
    return contentPath('notes', slug);
  }
}
