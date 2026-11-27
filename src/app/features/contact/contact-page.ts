import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profileLinks } from '../../../config/profile-links';
import { formatLocation, site } from '../../../config/site.config';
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
      <dl class="panel max-w-2xl px-5">
        <div class="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline">
          <dt class="text-sm text-ink-soft">Location</dt>
          <dd>{{ location }}</dd>
        </div>
        @for (link of links; track link.href) {
          <div class="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline">
            <dt class="text-sm text-ink-soft">{{ link.label }}</dt>
            <dd>
              <a class="content-link break-all" [href]="link.href" [attr.rel]="link.rel">{{ link.text }}</a>
            </dd>
          </div>
        }
        <div class="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline">
          <dt class="text-sm text-ink-soft">Résumé</dt>
          <dd class="flex flex-wrap gap-3">
            <a routerLink="/resume" class="btn btn-secondary">View résumé</a>
            @if (site.resumePdf) {
              <a class="btn btn-secondary" [href]="site.resumePdf">Download PDF</a>
            }
          </dd>
        </div>
      </dl>
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  protected readonly site = site;
  protected readonly location = formatLocation(site.location);
  protected readonly links = profileLinks(site);
}
