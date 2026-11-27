import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <p class="text-sm font-medium text-accent">404</p>
    <h1 class="mt-3 font-display text-4xl font-semibold tracking-tight">Page not found</h1>
    <p class="mt-4 max-w-xl text-ink-soft">That address is not part of this site.</p>
    <p class="mt-6">
      <a routerLink="/" class="btn btn-primary">Return home</a>
    </p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {}
