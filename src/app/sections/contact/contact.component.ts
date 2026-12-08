import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

/** Pre-filled subject for the "send me an email" link. */
const EMAIL_SUBJECT = 'Hello from your portfolio';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private readonly document = inject(DOCUMENT);
  protected readonly profile = PROFILE;
  protected readonly mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
  protected readonly copied = signal(false);

  protected copyEmail(): void {
    void this.document.defaultView?.navigator.clipboard
      ?.writeText(PROFILE.email)
      .then(() => this.copied.set(true));
  }
}
