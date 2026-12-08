import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WORK } from '../../data/portfolio.data';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <div class="section__head">
      <p class="section__kicker">// selected work</p>
      <h2>Systems I've built, led or modernised</h2>
      <p class="section__sub">Most of this runs behind a bank's or a client's login, so I describe it here instead of linking to it.</p>
    </div>
    <div class="grid">
      @for (w of work; track w.name; let i = $index) {
        <article class="case" appReveal [appRevealDelay]="(i % 3) * 60">
          <div class="ns">namespace {{ namespaceOf(w.ns) }}.<b>{{ typeOf(w.ns) }}</b></div>
          <h3>{{ w.name }}</h3>
          <div class="metric"><strong>{{ w.metric }}</strong><span>{{ w.metricLabel }}</span></div>
          <p>{{ w.text }}</p>
          <ul class="chips">
            @for (t of w.tags; track t) { <li class="chip">{{ t }}</li> }
          </ul>
        </article>
      }
    </div>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .case {
      display: flex; flex-direction: column; background: var(--surface); border: 1px solid var(--line);
      border-radius: var(--radius); padding: 24px; transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
    }
    .case:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--primary) 50%, var(--line)); box-shadow: var(--shadow); }
    .case:first-child { grid-column: span 2; background: linear-gradient(135deg, var(--primary-soft), transparent 60%), var(--surface); }
    .ns { font: 500 0.78rem var(--font-mono); color: var(--muted); }
    .ns b { color: var(--primary); font-weight: 500; }
    h3 { font-size: 1.55rem; margin: 10px 0 12px; }
    .case p { color: var(--muted); font-size: 0.97rem; flex: 1; }
    .metric { display: flex; align-items: baseline; gap: 8px; margin: 4px 0 16px; }
    .metric strong { font: 800 1.9rem/1 var(--font-display); color: var(--accent); letter-spacing: -0.02em; }
    .metric span { color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 1000px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 680px) { .grid { grid-template-columns: 1fr; } .case:first-child { grid-column: auto; } }
  `,
})
export class WorkComponent {
  protected readonly work = WORK;
  protected namespaceOf(ns: string): string { return ns.slice(0, ns.lastIndexOf('.')); }
  protected typeOf(ns: string): string { return ns.slice(ns.lastIndexOf('.') + 1); }
}
