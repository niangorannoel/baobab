import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../data/projects';
import { RevealDirective } from '../directives/reveal';

@Component({
  selector: 'app-realisations-page',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="page-head">
      <div class="wrap">
        <p class="eyebrow">Réalisations</p>
        <h1>Des chantiers<br />en conditions réelles.</h1>
        <p class="lead">Sites industriels, mines, data centers et réseaux privés : quelques exemples de nos déploiements.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid">
        @for (p of projects; track p.title) {
          <article class="card" appReveal>
            <div class="card__visual" [style.background]="'linear-gradient(135deg,' + p.hue + ' 0%, #141414 140%)'">
              <span>{{ p.year }}</span>
            </div>
            <div class="card__body">
              <p class="eyebrow">{{ p.category }}</p>
              <h2>{{ p.title }}</h2>
              <p>{{ p.desc }}</p>
              <ul>
                @for (t of p.tags; track t) {
                  <li class="tag">{{ t }}</li>
                }
              </ul>
            </div>
          </article>
        }
      </div>
      <div class="wrap cta-line">
        <p>Votre site a un besoin similaire ?</p>
        <a routerLink="/contact" class="btn btn--primary">Parler de mon projet</a>
      </div>
    </section>
  `,
  styles: `
    .page-head { padding: clamp(3.5rem, 8vw, 6rem) 0 clamp(2.5rem, 5vw, 4rem); border-bottom: 1px solid var(--line); }
    .page-head h1 { color: var(--ink); }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.75rem; }
    .card { background: #fff; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
    .card__visual { height: 240px; display: flex; align-items: flex-end; padding: 1.4rem; }
    .card__visual span { font-family: var(--display); font-weight: 800; font-size: 3rem; color: rgba(255,255,255,.85); line-height: 1; }
    .card__body { padding: 2rem 2.2rem 2.4rem; }
    .card__body .eyebrow { font-size: 0.8rem; margin-bottom: 0.5rem; }
    .card__body ul { list-style: none; padding: 0; margin: 1.2rem 0 0; display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .cta-line { display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; flex-wrap: wrap; margin-top: 4rem; padding-top: 2.5rem; border-top: 1px solid var(--line); }
    .cta-line p { font-family: var(--display); font-size: 1.8rem; text-transform: uppercase; font-weight: 700; color: var(--ink); margin: 0; }
    @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class RealisationsPage {
  readonly projects = PROJECTS;
}
