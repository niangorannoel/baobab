import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECTORS } from '../data/sectors';
import { PROJECTS } from '../data/projects';
import { SectorIconComponent } from '../components/sector-icon';
import { RevealDirective } from '../directives/reveal';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, SectorIconComponent, RevealDirective],
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="wrap hero__grid">
        <div class="hero__copy">
          <p class="eyebrow">Intégrateur industriel · Afrique de l'Ouest</p>
          <h1>Des infrastructures <span>critiques</span> qui tiennent.</h1>
          <p class="lead">
            Nous concevons, installons et maintenons les systèmes qui font tourner l'industrie :
            sécurité, télécoms, énergie, ERP et cybersécurité, d'un seul interlocuteur.
          </p>
          <div class="hero__actions">
            <a routerLink="/expertises" class="btn btn--ghost">Nos expertises</a>
            <a routerLink="/contact" class="btn btn--primary">Demander un devis</a>
          </div>
        </div>

        <aside class="hero__panel" aria-label="Nos cinq domaines">
          <div class="hero__sun" aria-hidden="true"></div>
          <ol>
            @for (s of sectors; track s.id) {
              <li>
                <a [routerLink]="['/expertises']" [fragment]="s.id">
                  <span class="num">{{ s.number }}</span>
                  <app-sector-icon [name]="s.icon" />
                  <span>{{ s.title }}</span>
                </a>
              </li>
            }
          </ol>
        </aside>
      </div>
    </section>

    <!-- Marquee -->
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        @for (word of marquee; track $index) {
          <span>{{ word }}</span>
        }
        @for (word of marquee; track $index) {
          <span>{{ word }}</span>
        }
      </div>
    </div>

    <!-- Expertises -->
    <section class="section">
      <div class="wrap">
        <header class="head" appReveal>
          <p class="eyebrow">01 — Expertises</p>
          <h2>Cinq métiers,<br />un seul projet.</h2>
          <p class="lead">Chaque domaine est porté par des équipes spécialisées, coordonnées pour éviter les silos entre le terrain et le SI.</p>
        </header>

        <div class="sector-grid">
          @for (s of sectors; track s.id; let i = $index) {
            <article class="card sector" [class.sector--wide]="i === 0" appReveal>
              <div class="card__icon"><app-sector-icon [name]="s.icon" /></div>
              <h3>{{ s.title }}</h3>
              <p>{{ s.summary }}</p>
              <ul>
                @for (p of s.points; track p) {
                  <li class="tag">{{ p }}</li>
                }
              </ul>
              <a [routerLink]="['/expertises']" [fragment]="s.id" class="more">En savoir plus →</a>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Pourquoi Baobab -->
    <section class="section section--dark">
      <div class="wrap why">
        <header class="head" appReveal>
          <p class="eyebrow">02 — Pourquoi Baobab</p>
          <h2>Pensé pour<br />le terrain africain.</h2>
        </header>
        <div class="why__grid">
          @for (w of why; track w.title; let i = $index) {
            <div class="why__item" appReveal>
              <span class="why__num">0{{ i + 1 }}</span>
              <h3>{{ w.title }}</h3>
              <p>{{ w.text }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Réalisations -->
    <section class="section">
      <div class="wrap">
        <header class="head head--row" appReveal>
          <div>
            <p class="eyebrow">03 — Réalisations</p>
            <h2>Quelques chantiers<br />récents.</h2>
          </div>
          <a routerLink="/realisations" class="btn btn--ghost">Toutes les réalisations</a>
        </header>
        <div class="projects">
          @for (p of projects; track p.title) {
            <article class="card project" appReveal>
              <div class="project__visual" [style.background]="'linear-gradient(135deg,' + p.hue + ' 0%, #141414 140%)'">
                <span>{{ p.year }}</span>
              </div>
              <div class="project__body">
                <p class="eyebrow">{{ p.category }}</p>
                <h3>{{ p.title }}</h3>
                <p>{{ p.desc }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta">
      <div class="wrap cta__inner" appReveal>
        <h2>Un projet industriel ?<br />Parlons-en.</h2>
        <a routerLink="/contact" class="btn btn--ghost cta__btn">Demander un devis</a>
      </div>
    </section>
  `,
  styles: `
    .hero { padding: clamp(3rem, 7vw, 6rem) 0 clamp(3rem, 6vw, 5rem); overflow: hidden; }
    .hero__grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: clamp(2rem, 5vw, 4.5rem); align-items: center; }
    .hero h1 span { color: var(--orange); }
    .hero__actions { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 2.2rem; }
    .hero__panel { position: relative; background: var(--ink); color: #f5f1ea; padding: 2.4rem; border-radius: 6px; overflow: hidden; }
    .hero__sun { position: absolute; width: 260px; height: 260px; right: -90px; top: -110px; border-radius: 50%; background: radial-gradient(circle, var(--orange) 0%, rgba(213,108,56,0.0) 70%); opacity: .9; }
    .hero__panel ol { list-style: none; margin: 0; padding: 0; position: relative; }
    .hero__panel li a { display: grid; grid-template-columns: 2.4rem 1.4rem 1fr; gap: 0.9rem; align-items: center; padding: 1rem 0; border-top: 1px solid rgba(255,255,255,0.12); text-decoration: none; font-weight: 500; transition: color .2s, padding .2s; }
    .hero__panel li a:hover { color: var(--gold); padding-left: 0.4rem; }
    .hero__panel .num { font-family: var(--display); color: var(--gold); font-weight: 700; }
    .hero__panel app-sector-icon { color: var(--orange); font-size: 1.3rem; }

    .marquee { background: var(--orange); color: #fff; overflow: hidden; white-space: nowrap; padding: 1rem 0; }
    .marquee__track { display: inline-flex; gap: 2.5rem; animation: slide 38s linear infinite; font-family: var(--display); font-size: 1.5rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; }
    .marquee__track span::after { content: '✳'; margin-left: 2.5rem; opacity: .7; }
    @keyframes slide { to { transform: translateX(-50%); } }

    .head { margin-bottom: clamp(2.5rem, 5vw, 4rem); max-width: 720px; }
    .head--row { max-width: none; display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
    .sector-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
    .card { background: #fff; border: 1px solid var(--line); border-radius: 6px; padding: 2rem; transition: transform .3s ease, box-shadow .3s ease, border-color .3s; }
    .card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -22px rgba(20,20,20,.35); border-color: rgba(213,108,56,.5); }
    .card h3 { margin-top: 1.2rem; font-size: 1.5rem; }
    .card p { font-size: 0.98rem; }
    .card__icon { width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%; background: rgba(213,108,56,.12); color: var(--orange-deep); font-size: 1.5rem; }
    .sector--wide { grid-column: span 2; }
    .sector ul { list-style: none; padding: 0; margin: 1rem 0 1.4rem; display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .more { font-weight: 600; text-decoration: none; color: var(--orange-deep); }
    .more:hover { text-decoration: underline; }

    .why__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.12); }
    .why__item { background: var(--ink); padding: 2.2rem 1.8rem 2.6rem; }
    .why__num { font-family: var(--display); font-weight: 800; font-size: 3rem; color: var(--gold); line-height: 1; display: block; margin-bottom: 1.4rem; }
    .why__item h3 { font-size: 1.35rem; }

    .projects { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
    .project { padding: 0; overflow: hidden; }
    .project__visual { height: 200px; position: relative; display: flex; align-items: flex-end; padding: 1.2rem; }
    .project__visual span { font-family: var(--display); font-weight: 800; font-size: 2.6rem; color: rgba(255,255,255,.85); line-height: 1; }
    .project__body { padding: 1.8rem 2rem 2.2rem; }
    .project__body .eyebrow { font-size: 0.8rem; margin-bottom: 0.5rem; }
    .project__body h3 { font-size: 1.7rem; }

    .cta { background: var(--orange); color: #fff; padding: clamp(3.5rem, 7vw, 5.5rem) 0; }
    .cta__inner { display: flex; justify-content: space-between; align-items: center; gap: 2rem; flex-wrap: wrap; }
    .cta h2 { color: #fff; margin: 0; }
    .cta__btn { color: #fff; border-color: #fff; }
    .cta__btn:hover { background: #fff; color: var(--orange-deep); border-color: #fff; }

    @media (max-width: 960px) {
      .hero__grid { grid-template-columns: 1fr; }
      .sector-grid { grid-template-columns: 1fr 1fr; }
      .why__grid { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 640px) {
      .sector-grid, .projects, .why__grid { grid-template-columns: 1fr; }
      .sector--wide { grid-column: auto; }
    }
  `,
})
export class HomePage {
  readonly sectors = SECTORS;
  readonly projects = PROJECTS.slice(0, 2);
  readonly marquee = ['Vidéosurveillance', 'Télécoms', 'Solaire', 'ERP', 'Cybersécurité', 'Infogérance'];
  readonly why = [
    { title: 'Un interlocuteur unique', text: "De l'étude au MCO, un seul chef de projet pour piloter sécurité, réseaux, énergie et IT." },
    { title: 'Conçu pour les sites isolés', text: "Autonomie énergétique, liaisons radio et équipements dimensionnés pour des conditions réelles." },
    { title: 'Maintenance réactive', text: "Des interventions rapides sur tout le territoire, avec des contrats de maintenance adaptés." },
    { title: 'Sécurité de bout en bout', text: "De la protection physique des sites à la protection des données, le même niveau d'exigence." },
  ];
}
