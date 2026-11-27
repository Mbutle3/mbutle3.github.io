import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-project-cover',
  template: `
    <svg viewBox="0 0 160 96" class="h-full w-full text-ink-faint" aria-hidden="true">
      @switch (motif()) {
        @case ('nodes') {
          <g fill="none" stroke="currentColor" stroke-width="1">
            <path d="M24 68h36l20-36h36l20 24" />
          </g>
          <g fill="var(--accent)">
            <circle cx="24" cy="68" r="2" />
            <circle cx="60" cy="68" r="2" />
            <circle cx="80" cy="32" r="2" />
            <circle cx="116" cy="32" r="2" />
            <circle cx="136" cy="56" r="2" />
          </g>
        }
        @default {
          <g fill="none" stroke="currentColor" stroke-width="1">
            <path d="M20 24h120M20 48h120M20 72h120M40 16v64M80 16v64M120 16v64" />
          </g>
        }
      }
    </svg>
  `,
  host: { class: 'tech-grid block aspect-[5/3] border border-line' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCover {
  readonly category = input('Project');
  protected readonly motif = computed(() =>
    this.category().toLowerCase().includes('educat') ? 'nodes' : 'grid',
  );
}