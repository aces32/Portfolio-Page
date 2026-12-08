import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RouteSeo } from './core/seo';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Sulaimon Buari — Software Developer | .NET, C#, TypeScript, Azure',
    data: {
      seo: {
        path: '/',
        description:
          'Sulaimon Buari is a Munich-based Software Developer with 9+ years of C#, .NET, TypeScript and Azure experience across banking, payments, insurance, media and life-science manufacturing.',
      } satisfies RouteSeo,
    },
  },
  {
    path: 'cv',
    title: 'CV — Sulaimon Buari, Software Developer (.NET · C# · Azure)',
    data: {
      seo: {
        path: '/cv/', // Netlify serves the prerendered page at /cv/ (with slash)
        description:
          'View or download the CV of Sulaimon Buari, Software Developer in Munich: .NET, C#, TypeScript, Azure, banking and payments platforms, AZ-204 certified.',
      } satisfies RouteSeo,
    },
    // Lazy-loaded so PDF.js only downloads when someone opens the CV.
    loadComponent: () => import('./pages/cv/cv-viewer.component').then((m) => m.CvViewerComponent),
  },
  { path: '**', redirectTo: '' },
];
