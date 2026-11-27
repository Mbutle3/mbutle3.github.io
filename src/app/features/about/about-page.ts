import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { groupCompetencies, profile } from '../../../config/profile';
import { site } from '../../../config/site.config';
import { CredentialList } from '../../shared/profile/credential-list';
import { Timeline } from '../../shared/profile/timeline';
import { IndexList } from '../../shared/ui/index-list';
import { SectionPage } from '../../shared/ui/section-page';
import { ResumeActions } from '../../shared/profile/resume-actions';
import { TechMark, technologyGroups } from '../../shared/visual/tech-mark';

@Component({
  selector: 'app-about-page',
  imports: [SectionPage, Timeline, CredentialList, IndexList, NgOptimizedImage, TechMark, ResumeActions],
  templateUrl: './about-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPage {
  protected readonly site = site;
  protected readonly biography = profile.biography;
  protected readonly lead = profile.biography[0] ?? site.introduction;
  protected readonly remainder = profile.biography.slice(1);
  protected readonly groups = groupCompetencies(profile.competencies);
  protected readonly technologyGroups = technologyGroups;
  protected readonly exploration = profile.exploration;
  protected readonly principles = profile.principles;
  protected readonly experienceNote = profile.experienceNote;
  protected readonly employment = profile.employment;
  protected readonly education = profile.education;
  protected readonly certifications = profile.certifications;
  protected readonly objectives = profile.objectives;

  protected headingId(group: string): string {
    return `competency-${group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }

  protected areaId(title: string): string {
    return `explore-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }
}
