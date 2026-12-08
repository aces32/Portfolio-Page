import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { DOMAINS, EXPERIENCE } from '../../data/portfolio.data';
import { Domain } from '../../data/portfolio.models';
import { RevealDirective } from '../../core/reveal.directive';

interface Part { text: string; num: boolean }

/** Splits a bullet so figures like "40%", "10,000+" or "1M+" can be highlighted. */
const splitNumbers = (s: string): Part[] =>
  s.split(/(\d[\d,.]*(?:M\+|%|\+))/g).filter(Boolean).map((text) => ({ text, num: /^\d/.test(text) }));

/** A short, stable pseudo commit hash so each role looks like a git log entry. */
const shortHash = (s: string): string => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
};

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
})
export class ExperienceComponent {
  protected readonly domains = DOMAINS;
  protected readonly roles = EXPERIENCE.map((r) => ({
    ...r,
    hash: shortHash(r.company + r.date),
    parts: r.bullets.map(splitNumbers),
  }));

  /** Only offer filters for domains that actually appear. */
  protected readonly filters: ('all' | Domain)[] = [
    'all',
    ...(Object.keys(DOMAINS) as Domain[]).filter((d) => EXPERIENCE.some((r) => r.domain === d)),
  ];
  protected readonly filter = signal<'all' | Domain>('all');
  protected readonly visible = computed(() =>
    this.filter() === 'all' ? this.roles : this.roles.filter((r) => r.domain === this.filter()),
  );
  protected readonly industries = new Set(EXPERIENCE.map((r) => r.domain)).size;

  /** The two most recent roles start expanded. */
  private readonly expanded = signal(new Set(this.roles.slice(0, 2).map((r) => r.hash)));
  protected isOpen(hash: string): boolean { return this.expanded().has(hash); }
  protected toggle(hash: string): void {
    this.expanded.update((set) => {
      const next = new Set(set);
      if (next.has(hash)) next.delete(hash);
      else next.add(hash);
      return next;
    });
  }

  protected label(f: 'all' | Domain): string { return f === 'all' ? 'All' : this.domains[f]; }
}
