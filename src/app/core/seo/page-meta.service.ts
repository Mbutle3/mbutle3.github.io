import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, TitleStrategy } from '@angular/router';
import { filter } from 'rxjs';
import { canonicalUrl, descriptionFromRoute, formatDocumentTitle } from './document-title';
import { absoluteAsset, structuredData } from './structured-data';
import { site } from '../../../config/site.config';

@Injectable({ providedIn: 'root' })
export class PageMetaService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly titles = inject(TitleStrategy);

  constructor() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.apply(this.router.url);
    });
  }

  private apply(url: string): void {
    const snapshot = this.router.routerState.snapshot.root;
    const title = formatDocumentTitle(this.titles.buildTitle(this.router.routerState.snapshot));
    const description = descriptionFromRoute(snapshot);
    const canonical = canonicalUrl(url);

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'author', content: site.fullName });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: site.siteName });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.setShareImage(site.headshot ? absoluteAsset(site.headshot.src) : absoluteAsset('og.svg'));
    this.setCanonical(canonical);
    this.setStructuredData();
  }

  private setShareImage(image: string | null): void {
    const card = image ? 'summary_large_image' : 'summary';
    this.meta.updateTag({ name: 'twitter:card', content: card });
    if (image) {
      this.meta.updateTag({ property: 'og:image', content: image });
      this.meta.updateTag({ name: 'twitter:image', content: image });
      return;
    }
    this.meta.removeTag('property="og:image"');
    this.meta.removeTag('name="twitter:image"');
  }

  private setStructuredData(): void {
    const id = 'structured-data';
    let script = this.document.getElementById(id);
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData());
  }

  private setCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
