import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-project-cover',
  template: `
    <svg viewBox="0 0 640 400" class="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="400" fill="var(--elevated)" />
      @if (motif() === 'schedule') {
        <circle cx="470" cy="196" r="118" fill="none" stroke="var(--accent)" stroke-width="12" />
        <circle cx="470" cy="196" r="74" fill="none" stroke="var(--ink)" stroke-opacity="0.28" stroke-width="2" />
        <path
          d="M470 78a118 118 0 0 1 102 176"
          fill="none"
          stroke="var(--ink)"
          stroke-width="4"
          stroke-linecap="round"
        />
        <rect x="52" y="92" width="230" height="40" rx="12" fill="var(--accent)" />
        <rect x="52" y="150" width="292" height="40" rx="12" fill="var(--ink)" fill-opacity="0.14" />
        <rect x="52" y="208" width="168" height="40" rx="12" fill="var(--accent)" fill-opacity="0.45" />
        <rect x="52" y="266" width="250" height="40" rx="12" fill="var(--ink)" fill-opacity="0.08" />
      } @else {
        <rect x="72" y="78" width="360" height="210" rx="18" fill="var(--ink)" fill-opacity="0.06" />
        <rect x="112" y="112" width="360" height="210" rx="18" fill="var(--accent)" fill-opacity="0.22" />
        <rect x="156" y="148" width="360" height="176" rx="18" fill="var(--surface)" stroke="var(--line)" />
        <rect x="188" y="184" width="180" height="16" rx="8" fill="var(--accent)" />
        <rect x="188" y="216" width="260" height="12" rx="6" fill="var(--ink)" fill-opacity="0.16" />
        <rect x="188" y="244" width="210" height="12" rx="6" fill="var(--ink)" fill-opacity="0.1" />
      }
    </svg>
  `,
  host: { class: 'block overflow-hidden bg-elevated' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCover {
  readonly category = input('Project');
  protected readonly motif = computed(() =>
    this.category().toLowerCase().includes('educat') ? 'schedule' : 'planes',
  );
}
