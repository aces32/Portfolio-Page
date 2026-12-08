import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CERTIFICATIONS, EDUCATION } from '../../data/portfolio.data';

@Component({
  selector: 'app-credentials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <h2 class="section__kicker">// certifications</h2>
      <ul class="list">
        @for (c of certs; track c.name) {
          <li [class.featured]="c.featured"><span>{{ c.name }}</span><span class="by">{{ c.by }}</span></li>
        }
      </ul>
    </div>
    <div>
      <h2 class="section__kicker">// education</h2>
      <ul class="list">
        @for (e of education; track e.degree) {
          <li class="edu"><strong>{{ e.degree }}</strong><span>{{ e.school }} · {{ e.date }} · {{ e.note }}</span></li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host { display: grid !important; grid-template-columns: 1fr 1fr; gap: 48px; }
    .list { list-style: none; padding: 0; margin: 0; }
    li { display: flex; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px dashed var(--line); }
    .by { font: 500 0.8rem var(--font-mono); color: var(--muted); white-space: nowrap; }
    .featured {
      border: 1px solid color-mix(in srgb, #0078d4 45%, var(--line)); border-radius: 12px; padding: 16px 18px;
      background: color-mix(in srgb, #0078d4 7%, var(--surface)); margin-bottom: 8px; font-weight: 600;
    }
    .edu { display: block; }
    .edu strong { display: block; }
    .edu span { color: var(--muted); font-size: 0.92rem; }
    @media (max-width: 680px) { :host { grid-template-columns: 1fr; } }
  `,
})
export class CredentialsComponent {
  protected readonly certs = CERTIFICATIONS;
  protected readonly education = EDUCATION;
}
