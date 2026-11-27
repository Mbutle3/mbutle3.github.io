import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects } from '../../../content/registry';
import { projectStatusLabels } from '../../../content/models';
import { EmptyState } from '../../shared/ui/empty-state';
import { SectionPage } from '../../shared/ui/section-page';
import { ProjectVisual } from '../../shared/visual/project-visual';
import { filterProjects, projectFilterOptions } from './project-filter';

@Component({
  selector: 'app-projects-page',
  imports: [SectionPage, EmptyState, RouterLink, ProjectVisual],
  templateUrl: './projects-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsPage {
  protected readonly projects = projects;
  protected readonly options = projectFilterOptions(projects);
  protected readonly statusLabels = projectStatusLabels;
  protected readonly query = signal('');
  protected readonly technology = signal('');
  protected readonly category = signal('');
  protected readonly status = signal('');
  protected readonly filtered = computed(() =>
    filterProjects(projects, {
      query: this.query(),
      technology: this.technology(),
      category: this.category(),
      status: this.status(),
    }).slice().sort((a, b) => Number(b.featured === true) - Number(a.featured === true)),
  );

  protected onQuery(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) this.query.set(target.value);
  }

  protected onTechnology(event: Event): void {
    this.setSelect(this.technology, event);
  }

  protected onCategory(event: Event): void {
    this.setSelect(this.category, event);
  }

  protected onStatus(event: Event): void {
    this.setSelect(this.status, event);
  }

  protected clearFilters(): void {
    this.query.set('');
    this.technology.set('');
    this.category.set('');
    this.status.set('');
  }

  protected resultLabel(count: number): string {
    return count === 1 ? '1 project' : `${count} projects`;
  }

  private setSelect(target: { set: (value: string) => void }, event: Event): void {
    const element = event.target;
    if (element instanceof HTMLSelectElement) target.set(element.value);
  }
}
