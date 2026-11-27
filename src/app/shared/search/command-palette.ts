import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { navigation } from '../../../config/navigation';
import { projects } from '../../../content/registry';
import {
  filterCommands,
  moveActiveIndex,
  type CommandItem,
} from '../../core/search/command-filter';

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
  private readonly optionButtons = viewChildren<ElementRef<HTMLButtonElement>>('option');
  private previouslyFocused: HTMLElement | null = null;
  private restoreFocus = false;

  private readonly commands: readonly CommandItem[] = [
    ...navigation.map((item) => ({
      label: item.label,
      path: item.path,
      description: item.description,
      group: 'Page',
    })),
    ...projects.map((project) => ({
      label: project.title,
      path: `/projects/${project.slug}`,
      description: project.description,
      group: 'Project',
    })),
  ];

  readonly open = signal(false);
  readonly query = signal('');
  readonly activeIndex = signal(0);
  readonly results = computed(() => filterCommands(this.commands, this.query()));

  constructor() {
    if (this.isBrowser) {
      const onKey = (event: KeyboardEvent) => this.onDocumentKey(event);
      this.document.addEventListener('keydown', onKey, true);
      this.destroyRef.onDestroy(() => {
        this.document.removeEventListener('keydown', onKey, true);
        this.document.body.style.overflow = '';
        this.setBackgroundInert(false);
      });
    }

    effect(() => {
      if (!this.isBrowser) return;
      const isOpen = this.open();
      this.document.body.style.overflow = isOpen ? 'hidden' : '';
      this.setBackgroundInert(isOpen);
      if (!isOpen) {
        if (this.restoreFocus) {
          this.restoreFocus = false;
          this.previouslyFocused?.focus();
          this.previouslyFocused = null;
        }
        return;
      }
      this.input()?.nativeElement.focus();
    });

    effect(() => {
      if (!this.isBrowser || !this.open()) return;
      const element = this.optionButtons()[this.activeIndex()]?.nativeElement;
      element?.scrollIntoView({ block: 'nearest' });
    });
  }

  openPalette(): void {
    if (!this.isBrowser) return;
    if (this.open()) {
      this.input()?.nativeElement.focus();
      return;
    }
    const active = this.document.activeElement;
    this.previouslyFocused = active instanceof HTMLElement ? active : null;
    this.query.set('');
    this.activeIndex.set(0);
    this.open.set(true);
  }

  close(): void {
    if (!this.open()) return;
    this.restoreFocus = true;
    this.open.set(false);
  }

  onInput(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    this.query.set(target.value);
    this.activeIndex.set(0);
  }

  onDialogKey(event: KeyboardEvent): void {
    const target = event.target;
    const closing = target instanceof HTMLElement && target.hasAttribute('data-command-close');

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    if (closing) return;

    const results = this.results();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex.set(moveActiveIndex(this.activeIndex(), results.length, 1));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex.set(moveActiveIndex(this.activeIndex(), results.length, -1));
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      this.activeIndex.set(0);
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      this.activeIndex.set(results.length === 0 ? 0 : results.length - 1);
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
      ...root.querySelectorAll<HTMLElement>(
        'button:not([disabled]):not([tabindex="-1"]), input:not([disabled])',
      ),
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

  private setBackgroundInert(inert: boolean): void {
    const shell = this.document.querySelector('app-shell');
    if (!shell) return;
    for (const child of shell.children) {
      if (!(child instanceof HTMLElement) || child.tagName === 'APP-COMMAND-PALETTE') continue;
      if (inert) child.setAttribute('inert', '');
      else child.removeAttribute('inert');
    }
  }
}
