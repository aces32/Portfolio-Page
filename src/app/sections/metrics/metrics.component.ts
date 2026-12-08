import { ChangeDetectionStrategy, Component } from '@angular/core';
import { METRICS } from '../../data/portfolio.data';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-metrics',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  host: { class: 'wrap', 'aria-label': 'Impact in numbers', role: 'region' },
  template: `
    <ul class="grid">
      @for (m of metrics; track m.label; let i = $index) {
        <li class="metric" appReveal [appRevealDelay]="i * 60">
          <div class="v">{{ m.value }}</div>
          <div class="l">{{ m.label }}</div>
          <p class="n">{{ m.note }}</p>
        </li>
      }
    </ul>
  `,
  styles: `
    :host { display: block; padding: 24px 0; }
    .grid {
      list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr);
      border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); overflow: hidden;
    }
    .metric { padding: 26px 24px; border-right: 1px solid var(--line); }
    .metric:last-child { border-right: 0; }
    .v { font: 800 clamp(2rem, 3.6vw, 2.8rem)/1 var(--font-display); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .l { font-weight: 600; margin-top: 8px; }
    .n { color: var(--muted); font-size: 0.88rem; line-height: 1.45; margin: 4px 0 0; }
    @media (max-width: 1000px) {
      .grid { grid-template-columns: repeat(2, 1fr); }
      .metric:nth-child(2) { border-right: 0; }
      .metric:nth-child(-n + 2) { border-bottom: 1px solid var(--line); }
    }
    @media (max-width: 680px) {
      .grid { grid-template-columns: 1fr; }
      .metric { border-right: 0; border-bottom: 1px solid var(--line); }
      .metric:last-child { border-bottom: 0; }
    }
  `,
})
export class MetricsComponent {
  protected readonly metrics = METRICS;
}
