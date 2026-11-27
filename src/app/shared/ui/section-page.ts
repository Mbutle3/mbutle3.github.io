import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-page',
  template: `
    <header class="max-w-3xl">
      <p class="text-sm font-medium text-accent">{{ eyebrow() }}</p>
      <h1 class="mt-3 font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">{{
        title()
      }}</h1>
      <p class="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{{ summary() }}</p>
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
