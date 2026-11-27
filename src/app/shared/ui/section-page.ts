import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-page',
  template: `
    <header class="border-b border-line pb-8">
      <p class="font-mono text-[0.7rem] tracking-[0.18em] text-ink-faint uppercase">
        {{ eyebrow() }}
      </p>
      <h1 class="mt-3 text-3xl font-medium tracking-tight text-ink md:text-4xl">{{ title() }}</h1>
      <p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">{{ summary() }}</p>
    </header>
    <div class="mt-10">
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionPage {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly summary = input.required<string>();
}
