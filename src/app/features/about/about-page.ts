import { ChangeDetectionStrategy, Component } from '@angular/core';
import { groupCompetencies, profile } from '../../../config/profile';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-about-page',
  imports: [SectionPage],
  template: `
    <app-section-page
      eyebrow="Profile"
      title="About"
      summary="Competencies I use in practice. Employment, education, and certifications have not been published."
    >
      <div class="grid gap-10">
        @for (group of groups; track group.group) {
          <section [attr.aria-labelledby]="'competency-' + group.group">
            <h2
              [id]="'competency-' + group.group"
              class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase"
            >
              {{ group.group }}
            </h2>
            <ul class="mt-3 divide-y divide-line border-y border-line">
              @for (name of group.names; track name) {
                <li class="py-2.5 text-sm">{{ name }}</li>
              }
            </ul>
          </section>
        }
      </div>
    </app-section-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPage {
  protected readonly groups = groupCompetencies(profile.competencies);
}
