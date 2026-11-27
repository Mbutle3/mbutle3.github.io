import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { formatSpan, type TimelineItem } from '../../../config/profile';

@Component({
  selector: 'app-timeline',
  template: `
    <ol
      class="timeline"
      [class.divide-y]="true"
      [class.divide-line]="true"
      [class.border-y]="!framed()"
      [class.border-line]="!framed()"
      [class.panel]="framed()"
      [class.px-5]="framed()"
      [class.py-1]="framed()"
    >
      @for (item of items(); track item.organization + item.title) {
        <li class="resume-entry py-5">
          <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 class="text-base font-medium">{{ item.title }}</h3>
            @if (formatSpan(item); as span) {
              <p class="font-mono text-xs text-ink-faint">{{ span }}</p>
            }
          </div>
          <p class="text-sm text-ink-soft">
            {{ item.organization }}
            @if (item.location) {
              <span> · {{ item.location }}</span>
            }
          </p>
          @if (item.summary) {
            <p class="mt-2 max-w-2xl text-sm leading-relaxed">{{ item.summary }}</p>
          }
          @if (item.achievements && item.achievements.length > 0) {
            <ul class="mt-3 list-disc space-y-1 pl-5 text-sm">
              @for (point of item.achievements; track point) {
                <li>{{ point }}</li>
              }
            </ul>
          }
        </li>
      }
    </ol>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Timeline {
  readonly items = input.required<readonly TimelineItem[]>();
  readonly framed = input(false);
  protected readonly formatSpan = formatSpan;
}
