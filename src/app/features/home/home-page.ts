import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentPath } from '../../../config/indexing';
import { profileLinks } from '../../../config/profile-links';
import { groupCompetencies, profile } from '../../../config/profile';
import { formatLocation, site } from '../../../config/site.config';
import { articles, experiments, projects } from '../../../content/registry';
import { projectStatusLabels, type ArticleDocument, type ExperimentDocument } from '../../../content/models';
import { featuredExperiments, featuredProjects, recentArticles } from '../../core/content/selections';
import { ProjectVisual } from '../../shared/visual/project-visual';
import { marksForStack, TechMark, technologyGroups } from '../../shared/visual/tech-mark';
import { ResumeActions } from '../../shared/profile/resume-actions';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ProjectVisual, TechMark, ResumeActions],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly site = site;
  protected readonly location = formatLocation(site.location);
  protected readonly links = profileLinks(site);
  protected readonly heroLinks = this.links.filter((link) => link.label !== 'Email');
  protected readonly technologyGroups = technologyGroups;
  protected readonly groups = groupCompetencies(profile.competencies);
  protected readonly exploration = profile.exploration;
  protected readonly currentRole = profile.employment.find((item) => item.current);
  protected readonly education = profile.education[0];
  protected readonly featured = featuredProjects(projects);
  protected readonly otherProjects = projects.filter((project) => project.featured !== true);
  protected readonly publications = recentArticles(articles);
  protected readonly experiments = featuredExperiments(experiments);

  protected stackMarks(stack: readonly string[]) {
    return marksForStack(stack);
  }

  protected unlabeledStack(stack: readonly string[]): string[] {
    const named = new Set(this.stackMarks(stack).map((mark) => mark.name));
    return stack.filter((name) => !named.has(name));
  }

  protected statusLabel(status: string): string {
    return projectStatusLabels[status] ?? status;
  }

  protected articleHref(article: ArticleDocument): string | null {
    return contentPath('articles', article.slug);
  }

  protected experimentHref(experiment: ExperimentDocument): string | null {
    return contentPath('experiments', experiment.slug);
  }

  protected areaId(title: string): string {
    return `explore-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }
}
