import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from '../../../config/site.config';

@Component({
  selector: 'app-resume-actions',
  imports: [RouterLink],
  template: `
    <ul class="flex flex-wrap gap-3" aria-label="Résumé files">
      @if (showNative()) {
        <li><a routerLink="/resume" class="btn btn-secondary">View résumé</a></li>
      }
      @if (site.resumeSite) {
        <li>
          <a class="btn btn-secondary" [href]="site.resumeSite" rel="noopener noreferrer">View original résumé</a>
        </li>
      }
      @if (site.resumePdf) {
        <li>
          <a class="btn btn-secondary" [href]="site.resumePdf" target="_blank" rel="noopener noreferrer">Open PDF</a>
        </li>
        <li>
          <a class="btn btn-secondary" [href]="site.resumePdf" download>Download résumé</a>
        </li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumeActions {
  readonly showNative = input(true);
  protected readonly site = site;
}
