import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const SITE_URL = 'https://sulaimonbuari.netlify.app';
export const SITE_NAME = 'Sulaimon Buari';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

/** Per-route SEO data, set on each route's `data`. */
export interface RouteSeo {
  description: string;
  /** Path for the canonical URL, e.g. '/' or '/cv/'. */
  path: string;
}

/**
 * Sets the page title plus description, canonical URL, Open Graph and Twitter tags on every navigation.
 * Runs during prerendering, so each static HTML file ships with the right tags.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot) ?? SITE_NAME;
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const seo = route.data['seo'] as RouteSeo | undefined;

    this.title.setTitle(title);
    if (!seo) return;
    const url = `${SITE_URL}${seo.path}`;

    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });
    this.setCanonical(url);
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
