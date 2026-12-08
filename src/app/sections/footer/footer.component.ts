import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'wrap' },
  template: `
    <p><span class="t-prompt">Build succeeded.</span> 0 Warning(s) · 0 Error(s)</p>
    <p>© {{ year }} Sulaimon Buari · Built with Angular</p>
  `,
  styles: `
    :host {
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; padding: 32px 0 44px; margin-top: 64px;
      border-top: 1px solid var(--line); color: var(--muted); font: 400 0.82rem var(--font-mono);
    }
    p { margin: 0; }
  `,
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();
}
