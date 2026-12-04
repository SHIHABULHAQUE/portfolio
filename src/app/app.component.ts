import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { GameComponent } from './features/game/game.component';
import { FooterComponent } from './layout/footer/footer.component';
import { ScrollProgressComponent } from './layout/scroll-progress/scroll-progress.component';
import { CursorComponent } from './layout/cursor/cursor.component';
import { SceneComponent } from './layout/scene/scene.component';
import { Title, Meta, MetaDefinition } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, GameComponent, ScrollProgressComponent, CursorComponent, SceneComponent],
  template: `
    <a class="skip-link" href="#about">Skip to content</a>
    <app-scene />
    <app-cursor />
    <app-scroll-progress />
    <app-header />
    <main id="top">
      <router-outlet />
    </main>
    <app-footer />
    <!-- The arcade is a toy: it loads once the page is idle, never before -->
    @defer (on idle) {
      <app-game />
    }
  `,
  styles: [`
    main, app-footer { position: relative; z-index: 1; display: block; }
  `]
})
export class AppComponent {
  constructor(private title: Title, private meta: Meta) {
    const url = 'https://shihabulhaque.in/';
    const pageTitle = 'Mohammed Shihabul Haque | Senior Software Engineer & Team Lead';
    const description = 'Senior Software Engineer & Team Lead with 6+ years building finance, ERP and lending platforms with Angular, .NET, TypeScript and SQL Server.';
    const image = 'https://shihabulhaque.in/assets/images/og-image.png';
    this.title.setTitle(pageTitle);

    // updateTag replaces the tag from index.html instead of adding a duplicate
    ([
      { name: 'description', content: description },
      { name: 'keywords', content: 'Mohammed Shihabul Haque, Shihab, Shihabul Haque, Angular Developer, .NET Developer, Team Lead, Software Engineer, Pattambi, Kerala, Web Developer, Full Stack Developer' },
      { name: 'author', content: 'Mohammed Shihabul Haque' },

      // Open Graph: LinkedIn, WhatsApp, Facebook, Slack
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Mohammed Shihabul Haque' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: pageTitle },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Mohammed Shihabul Haque, Senior Software Engineer & Team Lead' },
      { property: 'og:locale', content: 'en_IN' },

      // X / Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: pageTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: 'Mohammed Shihabul Haque, Senior Software Engineer & Team Lead' }
    ] as MetaDefinition[]).forEach(tag => this.meta.updateTag(tag));
  }
}
