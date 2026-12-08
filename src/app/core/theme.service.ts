import { DOCUMENT, Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';

/**
 * Holds the colour theme. An inline script in index.html sets data-theme before Angular boots,
 * so there's no flash; this service reads it and keeps it in sync.
 * Uses get/setAttribute (not dataset) so it also works in the server-side DOM used for prerendering.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly theme = signal<Theme>(this.root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  constructor() {
    effect(() => {
      const t = this.theme();
      if (!this.isBrowser) return; // the inline script owns the attribute on first load
      this.root.setAttribute('data-theme', t);
      try {
        localStorage.setItem('theme', t);
      } catch {
        /* storage blocked (private mode): the theme still applies for this visit */
      }
    });
  }

  toggle(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }
}
