import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="border border-line px-5 py-4">
      <p class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase">{{ label() }}</p>
      <p class="mt-2 max-w-2xl text-ink-soft">{{ message() }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyState {
  readonly label = input.required<string>();
  readonly message = input.required<string>();
}
