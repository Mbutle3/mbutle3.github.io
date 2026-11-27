import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profileLinks } from '../../../config/profile-links';
import { groupCompetencies, profile } from '../../../config/profile';
import { formatLocation, site } from '../../../config/site.config';
import { projects } from '../../../content/registry';
import { CredentialList } from '../../shared/profile/credential-list';
import { ResumeActions } from '../../shared/profile/resume-actions';
import { Timeline } from '../../shared/profile/timeline';

@Component({
  selector: 'app-resume-page',
  imports: [RouterLink, Timeline, CredentialList, ResumeActions],
  templateUrl: './resume-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumePage {
  private readonly document = inject(DOCUMENT);

  protected readonly site = site;
  protected readonly location = formatLocation(site.location);
  protected readonly links = profileLinks(site);
  protected readonly groups = groupCompetencies(profile.competencies);
  protected readonly experienceNote = profile.experienceNote;
  protected readonly employment = profile.employment;
  protected readonly education = profile.education;
  protected readonly certifications = profile.certifications;
  protected readonly selectedProjects = projects;

  protected printResume(): void {
    this.document.defaultView?.print();
  }
}
