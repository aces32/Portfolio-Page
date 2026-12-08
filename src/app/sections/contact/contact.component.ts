import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PROFILE } from '../../data/portfolio.data';

/** Why someone is getting in touch; used as the email subject. */
const REASONS = ['A job opportunity', 'A freelance or contract project', 'A collaboration', 'Something else'] as const;
type Reason = (typeof REASONS)[number];

/**
 * Builds a pre-filled email and opens it in the visitor's own mail app (mailto:).
 * No backend, no form service, nothing stored.
 */
@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private readonly document = inject(DOCUMENT);
  protected readonly profile = PROFILE;
  protected readonly reasons = REASONS;
  /** True once the mail app has been asked to open, to show a fallback hint. */
  protected readonly opened = signal(false);
  protected readonly copied = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    reason: [REASONS[0] as Reason, Validators.required],
    message: ['', [Validators.required, Validators.maxLength(4000)]],
  });

  protected invalid(field: 'name' | 'message'): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, reason, message } = this.form.getRawValue();
    const subject = `${reason} — from ${name}`;
    const body = `Hi Sulaimon,\n\n${message}\n\nBest regards,\n${name}`;
    const href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.document.location.href = href;
    this.opened.set(true);
  }

  protected copyEmail(): void {
    void this.document.defaultView?.navigator.clipboard?.writeText(PROFILE.email).then(() => this.copied.set(true));
  }
}
