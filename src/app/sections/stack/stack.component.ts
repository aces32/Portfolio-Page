import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILLS } from '../../data/portfolio.data';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <div class="section__head">
      <p class="section__kicker">// using directives</p>
      <h2>Stack</h2>
      <p class="section__sub">C# and .NET at the centre, plus the tools to ship it, run it and watch it.</p>
    </div>
    <div class="grid">
      @for (g of skills; track g.ns; let i = $index) {
        <div class="using" appReveal [appRevealDelay]="(i % 3) * 60">
          <div class="head"><span class="kw">using</span> <b>{{ g.ns }}</b>;</div>
          <ul class="chips">
            @for (s of g.items; track s) { <li class="chip">{{ s }}</li> }
          </ul>
        </div>
      }
    </div>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
    .using { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 18px 18px 20px; }
    .head { font: 500 0.85rem var(--font-mono); margin-bottom: 14px; color: var(--muted); }
    .kw { color: var(--primary); }
    .head b { color: var(--text); font-weight: 700; }
    .chip { font-size: 0.8rem; color: var(--text); }
    @media (max-width: 1000px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 680px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class StackComponent {
  protected readonly skills = SKILLS;
}
