import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LucideMenu, LucideMoon, LucideSearch, LucideSun, LucideX } from '@lucide/angular';
import { primaryNavigation } from '../../../config/navigation';
import { site } from '../../../config/site.config';
import { PageMetaService } from '../../core/seo/page-meta.service';
import { ThemeService } from '../../core/theme/theme.service';
import { Breadcrumbs } from '../../shared/navigation/breadcrumbs';
import { CommandPalette } from '../../shared/search/command-palette';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    LucideSearch,
    LucideSun,
    LucideMoon,
    LucideMenu,
    LucideX,
    CommandPalette,
    Breadcrumbs,
  ],
  templateUrl: './shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex min-h-dvh flex-col',
  },
})
export class Shell {
  private readonly destroyRef = inject(DestroyRef);
  protected readonly theme = inject(ThemeService);
  protected readonly navigation = primaryNavigation;
  protected readonly site = site;
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);

  constructor() {
    inject(PageMetaService);
    afterNextRender(() => {
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') this.menuOpen.set(false);
      };
      document.addEventListener('keydown', onKey);
      this.destroyRef.onDestroy(() => document.removeEventListener('keydown', onKey));
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
