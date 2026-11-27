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
        <app-empty-state
          label="No notes published"
          message="Short references will be listed here after they are written."
        />
      } @else {
        <ol class="grid gap-4">
          @for (note of notes; track note.slug) {
            <li class="panel p-5">
              <p class="font-mono text-xs text-ink-soft">{{ note.topic }}</p>
              @if (href(note.slug); as path) {
                <h2 class="mt-2 font-display text-xl">
                  <a [routerLink]="path" class="card-link">{{ note.title }}</a>
                </h2>
              } @else {
                <h2 class="mt-2 font-display text-xl">{{ note.title }}</h2>
              }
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
