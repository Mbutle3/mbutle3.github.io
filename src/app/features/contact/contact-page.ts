import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from '../../../config/site.config';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-contact-page',
  imports: [SectionPage, RouterLink],
  template: `
    <app-section-page
      eyebrow="Contact"
      title="Contact"
      summary="Public professional paths. There is no contact form, because this site has no server."
    >
      <dl class="max-w-2xl border-y border-line">
        <div class="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline">
          <dt class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase">GitHub</dt>
          <dd>
            <a class="content-link break-all" [href]="site.github" rel="me noopener noreferrer">{{
              site.github
            }}</a>
          </dd>
        </div>
        @if (site.linkedin) {
          <div class="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline">
            <dt class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase">LinkedIn</dt>
            <dd>
              <a class="content-link break-all" [href]="site.linkedin" rel="me noopener noreferrer">{{
                site.linkedin
              }}</a>
            </dd>
          </div>
        }
        @if (site.email) {
          <div class="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline">
            <dt class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase">Email</dt>
            <dd>
              <a class="content-link break-all" [href]="'mailto:' + site.email">{{ site.email }}</a>
            </dd>
          </div>
        }
        <div class="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline">
          <dt class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase">Résumé</dt>
          <dd><a routerLink="/resume" class="content-link">View résumé</a></dd>
        </div>
      </dl>
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  protected readonly site = site;
}
