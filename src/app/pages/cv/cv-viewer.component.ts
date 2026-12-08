import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist';
import { PROFILE } from '../../data/portfolio.data';

type State = 'loading' | 'ready' | 'error';

/** Widest the CV is drawn, in CSS pixels. */
const MAX_WIDTH = 900;

/**
 * Shows the CV inside the site with PDF.js, so it opens in a tab on every browser —
 * including ones that would otherwise force a PDF download (Android Chrome, some desktop settings).
 */
@Component({
  selector: 'app-cv-viewer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './cv-viewer.component.html',
  styleUrl: './cv-viewer.component.css',
})
export class CvViewerComponent {
  protected readonly profile = PROFILE;
  protected readonly state = signal<State>('loading');
  private readonly pages = viewChild.required<ElementRef<HTMLDivElement>>('pages');
  private task?: PDFDocumentLoadingTask;
  private doc?: PDFDocumentProxy;
  private renderedWidth = 0;
  /** Incremented on each render so a slower, older render can't overwrite a newer one. */
  private renderId = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Everything here touches the DOM, so it only runs in the browser (never during prerendering).
    afterNextRender(() => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const onResize = () => {
        clearTimeout(timer);
        timer = setTimeout(() => void this.render(), 200);
      };
      window.addEventListener('resize', onResize);
      destroyRef.onDestroy(() => {
        window.removeEventListener('resize', onResize);
        clearTimeout(timer);
        void this.task?.destroy();
      });
      void this.load();
    });
  }

  private async load(): Promise<void> {
    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';
      this.task = pdfjs.getDocument({ url: PROFILE.cvPdf });
      this.doc = await this.task.promise;
      await this.render();
      this.state.set('ready');
    } catch (err) {
      console.error('Could not render CV', err);
      this.state.set('error');
    }
  }

  private async render(): Promise<void> {
    const doc = this.doc;
    if (!doc) return;
    const host = this.pages().nativeElement;
    const width = Math.min(host.clientWidth, MAX_WIDTH);
    if (!width || width === this.renderedWidth) return;

    const id = ++this.renderId;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const canvases: HTMLCanvasElement[] = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: (width / base.width) * dpr });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${width}px`;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', `CV page ${n} of ${doc.numPages}`);
      await page.render({ canvas, viewport }).promise;
      if (id !== this.renderId) return; // a newer render started while this one ran
      canvases.push(canvas);
    }
    host.replaceChildren(...canvases);
    this.renderedWidth = width;
  }
}
