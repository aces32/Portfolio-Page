import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavComponent } from '../../sections/nav/nav.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { MetricsComponent } from '../../sections/metrics/metrics.component';
import { WorkComponent } from '../../sections/work/work.component';
import { ExperienceComponent } from '../../sections/experience/experience.component';
import { StackComponent } from '../../sections/stack/stack.component';
import { AboutComponent } from '../../sections/about/about.component';
import { CredentialsComponent } from '../../sections/credentials/credentials.component';
import { ContactComponent } from '../../sections/contact/contact.component';
import { FooterComponent } from '../../sections/footer/footer.component';
import { CommandPaletteComponent } from '../../sections/command-palette/command-palette.component';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavComponent, HeroComponent, MetricsComponent, WorkComponent, ExperienceComponent, StackComponent,
    AboutComponent, CredentialsComponent, ContactComponent, FooterComponent, CommandPaletteComponent,
  ],
  template: `
    <a class="skip" href="#main">Skip to content</a>
    <app-nav />
    <main id="main">
      <app-hero />
      <app-metrics />
      <app-work id="work" class="section wrap" />
      <app-experience id="experience" class="section wrap" />
      <app-stack id="stack" class="section wrap" />
      <app-about id="about" class="section wrap" />
      <app-credentials class="section wrap" />
      <app-contact id="contact" class="section wrap" />
    </main>
    <app-footer />
    <app-command-palette />
  `,
})
export class HomeComponent {}
