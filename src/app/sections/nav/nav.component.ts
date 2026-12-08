import { ChangeDetectionStrategy, Component, DOCUMENT, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { ThemeService } from '../../core/theme.service';
import { PaletteService } from '../../core/palette.service';

@Component({
  selector: 'app-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
  host: { '[class.is-scrolled]': 'scrolled()', '(window:scroll)': 'onScroll()' },
})
export class NavComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly palette = inject(PaletteService);
  protected readonly scrolled = signal(false);
  protected readonly active = signal('');
  protected readonly links = [
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'stack', label: 'Stack' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);
    const document = inject(DOCUMENT);
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      // Highlight the link for whichever section crosses the middle of the viewport.
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && this.active.set(e.target.id)),
        { rootMargin: '-45% 0px -50% 0px' },
      );
      this.links.forEach((l) => {
        const el = document.getElementById(l.id);
        if (el) io.observe(el);
      });
      destroyRef.onDestroy(() => io.disconnect());
    });
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 8); // only bound in the browser
  }
}
