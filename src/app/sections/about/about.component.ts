import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../core/reveal.directive';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective, NgOptimizedImage],
  template: `
    <figure class="photo" appReveal>
      <img ngSrc="assets/workspace.jpg" alt="Sulaimon Buari at his desk, writing code on a laptop beside two monitors" width="810" height="1080" sizes="(max-width: 1000px) 90vw, 40vw" />
      <figcaption><span class="t-prompt">~/</span>lagos → munich</figcaption>
    </figure>
    <div class="copy" appReveal [appRevealDelay]="80">
      <p class="section__kicker">// about</p>
      <h2>Engineer first, curious always.</h2>
      <p>
        I trained as an electronics and computer engineer at Lagos State University and joined GTBank's software team in 2017.
        There I led GAPS, the bank's corporate payment system, and learned what changes when other people's money depends on
        your code. It has to be correct, it has to be fast, and it has to be boring in production.
      </p>
      <p>
        Since then I've owned financial integrations at Allianz, helped move Bank of Industry onto Azure, and delivered
        live-streaming and inventory systems at Appsfactory in Munich. Today I build industrial software for life-science
        manufacturing at ATS Life Sciences Systems.
      </p>
      <p>I also like teaching what I know. I've updated a C# training curriculum and onboarded and trained new developers.</p>
      <dl class="meta">
        <div><dt>Based in</dt><dd>{{ profile.location }}</dd></div>
        <div><dt>Languages</dt><dd>{{ profile.languages }}</dd></div>
        <div><dt>Teams</dt><dd>6+ agile teams, international and cross-functional</dd></div>
      </dl>
    </div>
  `,
  styles: `
    :host { display: grid !important; grid-template-columns: 0.8fr 1.2fr; gap: 64px; align-items: center; }
    .photo { margin: 0; position: relative; }
    .photo img { border-radius: 18px; aspect-ratio: 4 / 5; object-fit: cover; width: 100%; filter: grayscale(1) contrast(1.05); box-shadow: var(--shadow); }
    .photo::before { content: ''; position: absolute; inset: 18px -18px -18px 18px; border: 2px solid var(--primary); border-radius: 18px; z-index: -1; opacity: 0.5; }
    figcaption { position: absolute; left: 16px; bottom: 16px; font: 500 0.82rem var(--font-mono); background: var(--code-bg); color: var(--code-text); padding: 6px 12px; border-radius: 8px; }
    h2 { margin-bottom: 22px; }
    .copy p:not(.section__kicker) { color: var(--muted); }
    .meta { display: grid; gap: 10px; margin: 26px 0 0; padding-top: 22px; border-top: 1px solid var(--line); }
    .meta div { display: grid; grid-template-columns: 120px 1fr; gap: 12px; font-size: 0.95rem; }
    dt { font: 500 0.8rem/1.9 var(--font-mono); color: var(--accent); }
    dd { margin: 0; }
    @media (max-width: 1000px) { :host { grid-template-columns: 1fr; gap: 48px; } .photo { max-width: 380px; } }
    @media (max-width: 680px) { .meta div { grid-template-columns: 1fr; gap: 0; } .photo::before { inset: 12px -10px -12px 12px; } }
  `,
})
export class AboutComponent {
  protected readonly profile = PROFILE;
}
