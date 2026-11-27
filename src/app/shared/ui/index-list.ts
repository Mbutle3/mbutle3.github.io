import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-index-list',
  template: `
    <ol class="border-y border-line">
      @for (item of items(); track item; let index = $index) {
        <li
          class="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-3 last:border-b-0"
        >
          <span class="font-mono text-xs text-ink-faint">{{ indexLabel(index) }}</span>
          <span>{{ item }}</span>
        </li>
      }
    </ol>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndexList {
  readonly items = input.required<readonly string[]>();

  protected indexLabel(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
