import {
  ChangeDetectionStrategy, Component, DOCUMENT, ElementRef, computed, effect, inject, signal, viewChild,
} from '@angular/core';
import { PaletteService } from '../../core/palette.service';
import { ThemeService } from '../../core/theme.service';
import { PROFILE } from '../../data/portfolio.data';

interface Command {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

/** Ctrl/⌘+K quick-jump menu, built as a combobox + listbox (aria-activedescendant pattern). */
@Component({
  selector: 'app-command-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'onKey($event)' },
  templateUrl: './command-palette.component.html',
  styleUrl: './command-palette.component.css',
})
export class CommandPaletteComponent {
  protected readonly palette = inject(PaletteService);
  private readonly theme = inject(ThemeService);
  private readonly document = inject(DOCUMENT);
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('search');
  private lastFocus: HTMLElement | null = null;

  private readonly commands: Command[] = [
    { id: 'work', label: 'Selected work', hint: '#work', run: () => this.scrollTo('work') },
    { id: 'experience', label: 'Experience', hint: '#experience', run: () => this.scrollTo('experience') },
    { id: 'stack', label: 'Stack', hint: '#stack', run: () => this.scrollTo('stack') },
    { id: 'about', label: 'About', hint: '#about', run: () => this.scrollTo('about') },
    { id: 'contact', label: 'Contact', hint: '#contact', run: () => this.scrollTo('contact') },
    { id: 'book', label: 'Book an intro call', hint: '↗', run: () => this.openInNewTab(PROFILE.calendly) },
    { id: 'email', label: 'Copy email address', hint: 'clipboard', run: () => this.copyEmail() },
    { id: 'cv', label: 'View CV', hint: '↗', run: () => this.openInNewTab(PROFILE.cv) },
    { id: 'linkedin', label: 'View LinkedIn', hint: '↗', run: () => this.openInNewTab(PROFILE.linkedin) },
    { id: 'theme', label: 'Toggle theme', hint: 'light / dark', run: () => this.theme.toggle() },
  ];

  protected readonly query = signal('');
  protected readonly selected = signal(0);
  protected readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.commands.filter((c) => c.label.toLowerCase().includes(q));
  });
  protected readonly activeId = computed(() => {
    const c = this.results()[this.selected()];
    return c ? `cmd-${c.id}` : null;
  });

  constructor() {
    effect(() => {
      if (!this.palette.isOpen()) return;
      this.lastFocus = this.document.activeElement as HTMLElement | null;
      this.query.set('');
      this.selected.set(0);
      queueMicrotask(() => this.input()?.nativeElement.focus());
    });
  }

  protected setQuery(value: string): void {
    this.query.set(value);
    this.selected.set(0);
  }

  protected run(c: Command | undefined): void {
    if (!c) return;
    this.close();
    c.run();
  }

  protected close(): void {
    this.palette.close();
    this.lastFocus?.focus();
  }

  protected onKey(e: KeyboardEvent): void {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (this.palette.isOpen()) this.close();
      else this.palette.open();
      return;
    }
    if (!this.palette.isOpen()) return;

    const count = Math.max(1, this.results().length);
    switch (e.key) {
      case 'Escape':
        this.close();
        break;
      case 'ArrowDown':
        e.preventDefault();
        this.selected.update((i) => (i + 1) % count);
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.selected.update((i) => (i - 1 + count) % count);
        break;
      case 'Enter':
        e.preventDefault();
        this.run(this.results()[this.selected()]);
        break;
      case 'Tab':
        // Keep focus inside the dialog: the search box is its only tab stop.
        e.preventDefault();
        break;
    }
  }

  private scrollTo(id: string): void {
    this.document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  private openInNewTab(url: string): void {
    this.document.defaultView?.open(url, '_blank', 'noopener');
  }

  private copyEmail(): void {
    void this.document.defaultView?.navigator.clipboard?.writeText(PROFILE.email);
  }
}
