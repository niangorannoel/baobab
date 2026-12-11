import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECTORS } from '../data/sectors';
import { SectorIconComponent } from '../components/sector-icon';
import { RevealDirective } from '../directives/reveal';

@Component({
  selector: 'app-expertises-page',
  imports: [RouterLink, SectorIconComponent, RevealDirective],
  template: `
    <section class="page-head">
      <div class="wrap">
        <p class="eyebrow">Expertises</p>
        <h1>Cinq domaines,<br />une même exigence.</h1>
        <p class="lead">Nous intervenons de la conception à l'exploitation, avec nos propres équipes d'ingénierie, d'installation et de maintenance.</p>
      </div>
    </section>

    @for (s of sectors; track s.id; let i = $index) {
      <section class="block" [id]="s.id" [class.block--alt]="i % 2 === 1">
        <div class="wrap block__grid">
          <div class="block__side" appReveal>
            <span class="block__num">{{ s.number }}</span>
            <div class="block__icon"><app-sector-icon [name]="s.icon" /></div>
          </div>
          <div class="block__main" appReveal>
            <h2>{{ s.title }}</h2>
            <p class="lead">{{ s.description }}</p>
            <ul class="checks">
              @for (p of s.points; track p) {
                <li>{{ p }}</li>
              }
            </ul>
            <a routerLink="/contact" class="btn btn--primary">Parler de mon projet</a>
          </div>
        </div>
      </section>
    }
  `,
  styles: `
    .page-head { padding: clamp(3.5rem, 8vw, 6rem) 0 clamp(2.5rem, 5vw, 4rem); border-bottom: 1px solid var(--line); }
    .page-head h1 { color: var(--ink); }
    .block { padding: clamp(3.5rem, 7vw, 6rem) 0; border-bottom: 1px solid var(--line); scroll-margin-top: 90px; }
    .block--alt { background: var(--paper-2); }
    .block__grid { display: grid; grid-template-columns: 1fr 2fr; gap: clamp(2rem, 5vw, 5rem); align-items: start; }
    .block__side { display: flex; flex-direction: column; gap: 1.5rem; position: sticky; top: 110px; }
    .block__num { font-family: var(--display); font-weight: 800; font-size: clamp(5rem, 10vw, 8rem); line-height: .85; color: rgba(47,143,214,.22); }
    .block__icon { width: 64px; height: 64px; display: grid; place-items: center; border-radius: 50%; background: var(--ink); color: var(--accent); font-size: 1.8rem; }
    .block__main h2 { font-size: clamp(2rem, 4vw, 3rem); }
    .checks { list-style: none; padding: 0; margin: 2rem 0 2.4rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0.9rem 1.5rem; }
    .checks li { padding-left: 1.8rem; position: relative; font-weight: 500; }
    .checks li::before { content: ''; position: absolute; left: 0; top: 0.45rem; width: 12px; height: 12px; background: var(--accent); transform: rotate(45deg); }
    @media (max-width: 800px) {
      .block__grid { grid-template-columns: 1fr; }
      .block__side { position: static; flex-direction: row; align-items: center; justify-content: space-between; }
      .checks { grid-template-columns: 1fr; }
    }
  `,
})
export class ExpertisesPage {
  readonly sectors = SECTORS;
}
