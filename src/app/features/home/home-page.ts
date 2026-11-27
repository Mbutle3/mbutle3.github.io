import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentPath } from '../../../config/indexing';
import { profileLinks } from '../../../config/profile-links';
import { formatSpan, groupCompetencies, profile } from '../../../config/profile';
import { formatLocation, site } from '../../../config/site.config';
import { articles, experiments, projects } from '../../../content/registry';
import { projectStatusLabels, type ArticleDocument, type ExperimentDocument } from '../../../content/models';
import { featuredExperiments, featuredProjects, recentArticles } from '../../core/content/selections';
import { ProjectCover } from '../../shared/visual/project-cover';
import { SystemMark } from '../../shared/visual/system-mark';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, SystemMark, ProjectCover],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly site = site;
  protected readonly location = formatLocation(site.location);
  protected readonly links = profileLinks(site);
  protected readonly groups = groupCompetencies(profile.competencies);
  protected readonly principles = profile.principles;
  protected readonly currentRole = profile.employment.find((item) => item.current);
  protected readonly formatSpan = formatSpan;
  protected readonly education = profile.education[0];
  protected readonly featured = featuredProjects(projects);
  protected readonly publications = recentArticles(articles);
  protected readonly experiments = featuredExperiments(experiments);

  protected statusLabel(status: string): string {
    return projectStatusLabels[status] ?? status;
  }

  protected articleHref(article: ArticleDocument): string | null {
    return contentPath('articles', article.slug);
  }

  protected experimentHref(experiment: ExperimentDocument): string | null {
    return contentPath('experiments', experiment.slug);
  }

  protected indexLabel(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
