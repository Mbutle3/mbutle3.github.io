import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface TechnologyMark {
  name: string;
  src?: string;
  mono?: 'angular' | 'github' | 'next';
  wordmark?: boolean;
}

export const professionalMarks: readonly TechnologyMark[] = [
  { name: 'C#', src: 'icons/csharp.svg' },
  { name: '.NET', src: 'icons/dotnet.svg', wordmark: true },
  { name: 'Angular', mono: 'angular' },
  { name: 'TypeScript', src: 'icons/typescript.svg' },
  { name: 'Azure', src: 'icons/azure.svg' },
];

export const projectMarks: readonly TechnologyMark[] = [
  { name: 'Next.js', mono: 'next' },
  { name: 'React', src: 'icons/react.svg' },
  { name: 'TypeScript', src: 'icons/typescript.svg' },
  { name: 'Supabase', src: 'icons/supabase.svg' },
  { name: 'PostgreSQL', src: 'icons/postgresql.svg' },
];

export interface TechnologyGroup {
  title: string;
  note: string;
  marks: readonly TechnologyMark[];
}

export const technologyGroups: readonly TechnologyGroup[] = [
  {
    title: 'Professional engineering',
    note: 'Named in employment on the résumé. The marks are not a ranking or an endorsement.',
    marks: professionalMarks,
  },
  {
    title: 'Personal projects',
    note: 'Named in published personal products. This row is separate from employment.',
    marks: projectMarks,
  },
];

const catalog: readonly TechnologyMark[] = [...professionalMarks, ...projectMarks];

export function marksForStack(stack: readonly string[]): TechnologyMark[] {
  const seen = new Set<string>();
  const marks: TechnologyMark[] = [];
  for (const name of stack) {
    const mark = catalog.find((item) => item.name === name);
    if (!mark || seen.has(mark.name)) continue;
    seen.add(mark.name);
    marks.push(mark);
  }
  return marks;
}

export const technologyMarks = professionalMarks;

@Component({
  selector: 'app-tech-mark',
  template: `
    <span class="inline-flex size-7 shrink-0 items-center justify-center text-ink">
      @switch (mark().mono) {
        @case ('angular') {
          <svg viewBox="0 0 24 24" class="size-7" aria-hidden="true">
            <path
              fill="currentColor"
              d="M16.712 17.711H7.288l-1.204 2.916L12 24l5.916-3.373-1.204-2.916ZM14.692 0l7.832 16.855.814-12.856L14.692 0ZM9.308 0 .662 3.999l.814 12.856L9.308 0Zm-.405 13.93h6.198L12 6.396 8.903 13.93Z"
            />
          </svg>
        }
        @case ('github') {
          <svg viewBox="0 0 24 24" class="size-7" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            />
          </svg>
        }
        @case ('next') {
          <svg viewBox="0 0 24 24" class="size-7" aria-hidden="true">
            <path
              fill="currentColor"
              d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"
            />
          </svg>
        }
        @default {
          @if (mark().src; as src) {
            <img
              [src]="src"
              alt=""
              [class]="mark().wordmark ? 'h-5 w-auto' : 'size-7 object-contain'"
            />
          }
        }
      }
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechMark {
  readonly mark = input.required<TechnologyMark>();
}
