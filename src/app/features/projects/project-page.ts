import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { projectBodies } from '../../../content/project-bodies.generated';
import { projectStatusLabels } from '../../../content/models';
import { renderMarkdown } from '../../core/content/markdown';
import { ProjectCover } from '../../shared/visual/project-cover';
import { NotFoundPage } from '../not-found/not-found-page';
import { projectBySlug } from './project-route';

@Component({
  selector: 'app-project-page',
  imports: [NotFoundPage, ProjectCover],
  templateUrl: './project-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectPage {
  readonly slug = input<string>();
  protected readonly statusLabels = projectStatusLabels;
  protected readonly project = computed(() => projectBySlug(this.slug()));
  protected readonly bodyHtml = computed(() => {
    const project = this.project();
    if (!project) return '';
    const source = projectBodies[project.slug];
    if (!source || source.trim() === '') return '';
    return renderMarkdown(source);
  });
}
