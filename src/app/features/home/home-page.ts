import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentPath } from '../../../config/indexing';
import { profileLinks } from '../../../config/profile-links';
import { formatSpan, groupCompetencies, profile } from '../../../config/profile';
import { site } from '../../../config/site.config';
import { articles, experiments, projects } from '../../../content/registry';
import { projectStatusLabels, type ArticleDocument, type ExperimentDocument } from '../../../content/models';
import { featuredExperiments, featuredProjects, recentArticles } from '../../core/content/selections';
import { IndexList } from '../../shared/ui/index-list';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, IndexList],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly site = site;
  protected readonly links = profileLinks(site);
  protected readonly groups = groupCompetencies(profile.competencies);
  protected readonly interests = profile.interests;
  protected readonly employment = profile.employment.slice(0, 4);
  protected readonly featured = featuredProjects(projects);
  protected readonly publications = recentArticles(articles);
  protected readonly experiments = featuredExperiments(experiments);
  protected readonly formatSpan = formatSpan;

  protected statusLabel(status: string): string {
    return projectStatusLabels[status] ?? status;
  }

  protected articleHref(article: ArticleDocument): string | null {
    return contentPath('articles', article.slug);
  }

  protected experimentHref(experiment: ExperimentDocument): string | null {
    return contentPath('experiments', experiment.slug);
  }
}
