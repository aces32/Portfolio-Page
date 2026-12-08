import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { CodeWindowComponent } from './code-window.component';
import { PROFILE } from '../../data/portfolio.data';
import { prefersReducedMotion } from '../../core/motion';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CodeWindowComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  host: { class: 'wrap' },
})
export class HeroComponent {
  protected readonly profile = PROFILE;
  private readonly words = ['money', 'media', 'machines'];
  protected readonly word = signal(this.words[0]);
  protected readonly swapping = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      let i = 0;
      const timer = setInterval(() => {
        this.swapping.set(true);
        setTimeout(() => {
          i = (i + 1) % this.words.length;
          this.word.set(this.words[i]);
          this.swapping.set(false);
        }, 350);
      }, 2600);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }
}
