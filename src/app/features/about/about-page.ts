import { ChangeDetectionStrategy, Component } from '@angular/core';
import { groupCompetencies, profile } from '../../../config/profile';
import { site } from '../../../config/site.config';
import { CredentialList } from '../../shared/profile/credential-list';
import { Timeline } from '../../shared/profile/timeline';
import { IndexList } from '../../shared/ui/index-list';
import { SectionPage } from '../../shared/ui/section-page';

@Component({
  selector: 'app-about-page',
  imports: [SectionPage, Timeline, CredentialList, IndexList],
  templateUrl: './about-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPage {
  protected readonly site = site;
  protected readonly groups = groupCompetencies(profile.competencies);
  protected readonly interests = profile.interests;
  protected readonly employment = profile.employment;
  protected readonly education = profile.education;
  protected readonly certifications = profile.certifications;
  protected readonly objectives = profile.objectives;

  protected headingId(group: string): string {
    return `competency-${group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }
}
