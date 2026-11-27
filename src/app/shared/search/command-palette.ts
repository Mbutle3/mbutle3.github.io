import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { navigation } from '../../../config/navigation';
import { filterCommands, type CommandItem } from '../../core/search/command-filter';

@Component({
  selector: 'app-command-palette',
  templateUrl: './command-palette.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommandPalette {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('queryInput');
  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');
  private previouslyFocused: HTMLElement | null = null;

  private readonly commands: readonly CommandItem[] = navigation.map((item) => ({
    label: item.label,
    path: item.path,
    description: item.description,
  }));

  readonly open = signal(false);
  readonly query = signal('');
  readonly activeIndex = signal(0);
  readonly results = computed(() => filterCommands(this.commands, this.query()));

  constructor() {
    if (!this.isBrowser) return;
    const onKey = (event: KeyboardEvent) => this.onDocumentKey(event);
    this.document.addEventListener('keydown', onKey, true);
    this.destroyRef.onDestroy(() => this.document.removeEventListener('keydown', onKey, true));
  }

  openPalette(): void {
    if (!this.isBrowser) return;
    const active = this.document.activeElement;
    this.previouslyFocused = active instanceof HTMLElement ? active : null;
    this.query.set('');
    this.activeIndex.set(0);
    this.open.set(true);
    this.document.body.style.overflow = 'hidden';
    queueMicrotask(() => this.input()?.nativeElement.focus());
  }

  close(): void {
    if (!this.open()) return;
    this.open.set(false);
    if (this.isBrowser) this.document.body.style.overflow = '';
    this.previouslyFocused?.focus();
    this.previouslyFocused = null;
  }

  onInput(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    this.query.set(target.value);
    this.activeIndex.set(0);
  }

  onDialogKey(event: KeyboardEvent): void {
    const results = this.results();
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.move(1, results.length);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.move(-1, results.length);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const selected = results[this.activeIndex()];
      if (selected) this.activate(selected);
      return;
    }
    if (event.key === 'Tab') this.trapFocus(event);
  }

  activate(command: CommandItem): void {
    const path = command.path;
    this.close();
    void this.router.navigateByUrl(path);
  }

  activeId(): string {
    return `command-option-${this.activeIndex()}`;
  }

  private move(delta: number, count: number): void {
    if (count === 0) return;
    this.activeIndex.update((index) => (index + delta + count) % count);
  }

  private onDocumentKey(event: KeyboardEvent): void {
    const key = event.key.toLowerCase();
    const isShortcut =
      (event.ctrlKey || event.metaKey) &&
      !event.altKey &&
      !event.shiftKey &&
      (key === 'k' || event.code === 'KeyK');
    if (!isShortcut) return;
    event.preventDefault();
    if (this.open()) this.close();
    else this.openPalette();
  }

  private trapFocus(event: KeyboardEvent): void {
    const root = this.dialog()?.nativeElement;
    if (!root) return;
    const focusable = [
      ...root.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled])'),
    ];
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    const active = this.document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
