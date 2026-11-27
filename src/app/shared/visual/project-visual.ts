import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectCover } from './project-cover';

@Component({
  selector: 'app-project-visual',
  imports: [ProjectCover],
  template: `
    @if (cover()) {
      <img
        class="aspect-[21/9] w-full rounded-[14px] border border-line bg-surface object-contain"
        [src]="cover()"
        [alt]="alt()"
        width="1280"
        height="549"
        [attr.loading]="eager() ? 'eager' : 'lazy'"
        decoding="async"
      />
    } @else {
      <app-project-cover class="min-h-48" [category]="category()" />
    }
  `,
  host: { class: 'block self-start' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectVisual {
  readonly cover = input<string | undefined>();
  readonly alt = input('');
  readonly category = input('Project');
  readonly eager = input(false);
}
