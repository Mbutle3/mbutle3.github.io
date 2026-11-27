import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <p class="font-mono text-[0.7rem] tracking-[0.18em] text-ink-faint uppercase">404</p>
    <h1 class="mt-3 text-3xl font-medium tracking-tight">Page not found</h1>
    <p class="mt-4 max-w-xl text-ink-soft">That address is not part of this site.</p>
    <p class="mt-6">
      <a routerLink="/" class="content-link">Return home</a>
    </p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {}
