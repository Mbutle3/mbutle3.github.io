import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { projectBodies } from '../../../content/project-bodies.generated';
import { projectStatusLabels } from '../../../content/models';
import { renderMarkdown } from '../../core/content/markdown';
import { ProjectVisual } from '../../shared/visual/project-visual';
import { marksForStack, TechMark } from '../../shared/visual/tech-mark';
import { NotFoundPage } from '../not-found/not-found-page';
import { projectBySlug } from './project-route';

@Component({
  selector: 'app-project-page',
  imports: [NotFoundPage, ProjectVisual, TechMark],
  templateUrl: './project-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectPage {
  readonly slug = input<string>();
  protected readonly statusLabels = projectStatusLabels;
  protected stackMarks(stack: readonly string[]) {
    return marksForStack(stack);
  }

  protected unlabeledStack(stack: readonly string[]): string[] {
    const named = new Set(this.stackMarks(stack).map((mark) => mark.name));
    return stack.filter((name) => !named.has(name));
  }
  protected readonly project = computed(() => projectBySlug(this.slug()));
  protected readonly bodyHtml = computed(() => {
    const project = this.project();
    if (!project) return '';
    const source = projectBodies[project.slug];
    if (!source || source.trim() === '') return '';
    return renderMarkdown(source);
  });
}
