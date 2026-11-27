import { ChangeDetectionStrategy, Component } from '@angular/core';
import { groupCompetencies, profile } from '../../../config/profile';
import { site } from '../../../config/site.config';

@Component({
  selector: 'app-resume-page',
  template: `
    <article>
      <header class="border-b border-line pb-8">
        <p class="font-mono text-[0.7rem] tracking-[0.18em] text-ink-faint uppercase">Résumé</p>
        <h1 class="mt-3 text-3xl font-medium tracking-tight md:text-4xl">{{ site.name }}</h1>
        <p class="mt-2 text-ink-soft">{{ site.role }}</p>
        <p class="mt-4 max-w-2xl leading-relaxed text-ink-soft">{{ site.introduction }}</p>
        @if (site.resumePdf) {
          <p class="mt-4 text-sm">
            <a class="content-link" [href]="site.resumePdf">Download PDF</a>
          </p>
        }
      </header>

      <section class="mt-10" aria-labelledby="skills-heading">
        <h2 id="skills-heading" class="text-lg font-medium tracking-tight">Technical skills</h2>
        <div class="mt-4 grid gap-6">
          @for (group of groups; track group.group) {
            <div>
              <h3 class="font-mono text-[0.7rem] tracking-[0.16em] text-ink-faint uppercase">
                {{ group.group }}
              </h3>
              <p class="mt-2 text-sm">{{ group.names.join(', ') }}</p>
            </div>
          }
        </div>
      </section>

      <section class="mt-10" aria-labelledby="employment-heading">
        <h2 id="employment-heading" class="text-lg font-medium tracking-tight">Employment</h2>
        <p class="mt-3 text-sm text-ink-soft">Not published.</p>
      </section>

      <section class="mt-10" aria-labelledby="education-heading">
        <h2 id="education-heading" class="text-lg font-medium tracking-tight">Education</h2>
        <p class="mt-3 text-sm text-ink-soft">Not published.</p>
      </section>

      <section class="mt-10" aria-labelledby="certifications-heading">
        <h2 id="certifications-heading" class="text-lg font-medium tracking-tight">Certifications</h2>
        <p class="mt-3 text-sm text-ink-soft">Not published.</p>
      </section>

      <section class="mt-10" aria-labelledby="selected-projects-heading">
        <h2 id="selected-projects-heading" class="text-lg font-medium tracking-tight">Selected projects</h2>
        <p class="mt-3 text-sm text-ink-soft">Not published.</p>
      </section>
    </article>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumePage {
  protected readonly site = site;
  protected readonly groups = groupCompetencies(profile.competencies);
}
