import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { prefersReducedMotion } from '../../core/motion';

type Token = 'kw' | 'type' | 'str' | 'com' | 'fn' | 'prop' | '';
type Segment = readonly [Token, string];

const K: Token = 'kw', T: Token = 'type', S: Token = 'str', C: Token = 'com', F: Token = 'fn', P: Token = 'prop', _: Token = '';

/** The C# shown in the hero, pre-tokenised for syntax colouring. */
const CODE: Segment[][] = [
  [[C, '// Nine years of .NET, compiled.']],
  [[K, 'public sealed record '], [T, 'Developer'], [_, '('], [T, 'string'], [_, ' Name, '], [T, 'string'], [_, ' City)']],
  [[_, '{']],
  [[_, '    '], [K, 'public '], [T, 'string'], [_, '[] '], [P, 'Stack'], [_, ' { '], [K, 'get'], [_, '; '], [K, 'init'], [_, '; } =']],
  [[_, '        ['], [S, '"C#"'], [_, ', '], [S, '".NET"'], [_, ', '], [S, '"TypeScript"'], [_, ', '], [S, '"Azure"'], [_, ', '], [S, '"SQL"'], [_, '];']],
  [],
  [[_, '    '], [K, 'public async '], [T, 'Task'], [_, '<'], [T, 'Impact'], [_, '> '], [F, 'ShipAsync'], [_, '() =>']],
  [[_, '        '], [K, 'await '], [F, 'Build'], [_, '(correct: '], [K, 'true'], [_, ', fast: '], [K, 'true'], [_, ', boring: '], [K, 'true'], [_, ');']],
  [[_, '}']],
  [],
  [[K, 'var '], [_, 'me = '], [K, 'new '], [T, 'Developer'], [_, '('], [S, '"Sulaimon Buari"'], [_, ', '], [S, '"Munich"'], [_, ');']],
  [[K, 'await '], [_, 'me.'], [F, 'ShipAsync'], [_, '();']],
];

const lineLength = (line: Segment[]) => line.reduce((n, [, t]) => n + t.length, 0) + 1; // +1 for the newline
const TOTAL = CODE.reduce((n, l) => n + lineLength(l), 0);

interface RenderedLine { segments: Segment[]; caret: boolean }

@Component({
  selector: 'app-code-window',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './code-window.component.html',
  styleUrl: './code-window.component.css',
})
export class CodeWindowComponent {
  /** Number of characters typed so far. */
  private readonly typed = signal(prefersReducedMotion() ? TOTAL : 0);
  protected readonly termLines = signal(prefersReducedMotion() ? 3 : 0);

  protected readonly lines = computed<RenderedLine[]>(() => {
    const upTo = this.typed();
    const done = upTo >= TOTAL;
    const out: RenderedLine[] = [];
    let n = 0;
    for (const line of CODE) {
      if (n > upTo) break;
      const segments: Segment[] = [];
      for (const [tok, text] of line) {
        const shown = text.slice(0, Math.max(0, upTo - n));
        n += text.length;
        if (shown) segments.push([tok, shown]);
      }
      out.push({ segments, caret: !done && upTo <= n });
      n += 1;
    }
    return out;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      let timer: ReturnType<typeof setTimeout>;
      const typeNext = () => {
        this.typed.update((n) => Math.min(TOTAL, n + 3));
        if (this.typed() < TOTAL) timer = setTimeout(typeNext, 12 + Math.random() * 14);
        else timer = setTimeout(printNext, 300);
      };
      const printNext = () => {
        this.termLines.update((n) => n + 1);
        if (this.termLines() < 3) timer = setTimeout(printNext, 420);
      };
      timer = setTimeout(typeNext, 250);
      destroyRef.onDestroy(() => clearTimeout(timer));
    });
  }
}
