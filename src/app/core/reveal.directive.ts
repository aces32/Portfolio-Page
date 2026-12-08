import { Directive, ElementRef, afterNextRender, inject, input, DestroyRef } from '@angular/core';
import { prefersReducedMotion } from './motion';

/**
 * Fades an element in the first time it scrolls into view.
 * The hidden state is only applied in the browser, and only to elements below the fold,
 * so prerendered HTML (and visitors without JavaScript, and crawlers) always see the content.
 */
@Directive({
  selector: '[appReveal]',
  host: { '[style.transitionDelay.ms]': 'appRevealDelay()' },
})
export class RevealDirective {
  readonly appRevealDelay = input(0);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const belowFold = this.el.getBoundingClientRect().top > window.innerHeight;
      if (prefersReducedMotion() || !belowFold || !('IntersectionObserver' in window)) return;

      this.el.classList.add('reveal');
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            this.el.classList.add('is-in');
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(this.el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
