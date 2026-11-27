import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Credential } from '../../../config/profile';

@Component({
  selector: 'app-credential-list',
  template: `
    <ul class="divide-y divide-line border-y border-line">
      @for (item of items(); track item.name + item.issuer) {
        <li class="resume-entry flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
          <p class="text-sm">
            @if (item.url) {
              <a class="content-link" [href]="item.url" rel="noopener noreferrer">{{ item.name }}</a>
            } @else {
              <span>{{ item.name }}</span>
            }
            <span class="text-ink-soft">· {{ item.issuer }}</span>
          </p>
          @if (item.year || item.expires) {
            <p class="font-mono text-xs text-ink-faint">
              @if (item.year) {
                <span>{{ item.year }}</span>
              }
              @if (item.expires) {
                <span>Expires {{ item.expires }}</span>
              }
            </p>
          }
        </li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CredentialList {
  readonly items = input.required<readonly Credential[]>();
}
