import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-system-mark',
  template: `
    <svg viewBox="16 56 288 112" class="h-auto w-full text-ink-faint" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1">
        <path d="M40 150h70M110 150l40-70M150 80h60M210 80l40 50M250 130H290" />
        <path d="M150 80v70M150 150H40" />
        <path d="M210 80v50" />
      </g>
      <g fill="var(--canvas)" stroke="currentColor" stroke-width="1">
        <rect x="24" y="134" width="32" height="32" />
        <rect x="134" y="64" width="32" height="32" />
        <rect x="194" y="64" width="32" height="32" />
        <rect x="258" y="114" width="32" height="32" />
      </g>
      <g fill="var(--accent)">
        <circle cx="40" cy="150" r="2.5" />
        <circle cx="150" cy="80" r="2.5" />
        <circle cx="210" cy="80" r="2.5" />
        <circle cx="274" cy="130" r="2.5" />
      </g>
    </svg>
  `,
  host: {
    class: 'tech-grid block border border-line p-4',
    'aria-hidden': 'true',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SystemMark {}
