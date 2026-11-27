import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="panel px-6 py-6">
      <p class="font-display text-xl tracking-tight">{{ label() }}</p>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{{ message() }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyState {
  readonly label = input.required<string>();
  readonly message = input.required<string>();
}
