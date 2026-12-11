import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECTORS } from '../data/sectors';
import { PROJECTS } from '../data/projects';
import { SectorIconComponent } from '../components/sector-icon';
import { GlassSceneComponent } from '../components/glass-scene';
import { GaugeRingComponent } from '../components/gauge-ring';
import { ContactCardComponent } from '../components/contact-card';
import { RevealDirective } from '../directives/reveal';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, SectorIconComponent, GlassSceneComponent, GaugeRingComponent, ContactCardComponent, RevealDirective],
  template: `
    <!-- Hero : panneau biseauté, scène 3D en verre, anneaux animés -->
    <section class="hero">
      <div class="stage">
        <div class="stage__panel">
          <div class="stage__scene"><app-glass-scene /></div>

          <p class="stage__kicker">Intégrateur industriel · Afrique de l'Ouest</p>
          <p class="stage__keys"><span>Innovation,</span><br />Sécurisé, stable,<br />Accessible</p>

          <div class="stage__glass">
            <app-gauge-ring icon="cyber" label="" [delay]="0" />
            <p>Une seule plateforme pour piloter sécurité, réseaux, énergie et SI.</p>
          </div>

          <div class="stage__copy">
            <h1>Infrastructures critiques, du terrain au numérique.</h1>
            <p class="lead">Sécurité, télécoms, énergie, ERP et cybersécurité : un seul interlocuteur pour l'industrie.</p>
            <div class="stage__actions">
              <a routerLink="/expertises" class="btn btn--ghost btn--light">Nos expertises</a>
              <a routerLink="/realisations" class="btn btn--solid">Réalisations</a>
            </div>
          </div>

          <app-contact-card class="stage__card" />
        </div>

        <div class="pillars">
          @for (s of pillars; track s.id; let i = $index) {
            <article class="pillar" appReveal>
              <span class="pillar__num">0{{ i + 1 }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.summary }}</p>
              <a [routerLink]="['/expertises']" [fragment]="s.id" class="more">Découvrir →</a>
            </article>
          }
        </div>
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
              <div class="project__visual" [style.background]="'linear-gradient(135deg,' + p.hue + ' 0%, #0f1b26 140%)'">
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
    .hero { padding: clamp(1.5rem, 3vw, 2.5rem) 0 0; }
    .stage { width: min(1400px, 100% - 2rem); margin-inline: auto; }
    .stage__panel {
      position: relative; height: min(82vh, 780px); min-height: 600px; overflow: hidden; color: #ffffff;
      background: linear-gradient(120deg, #cfd9e0 0%, #a7bccb 30%, #7fc4ea 70%, #3f9fdc 100%);
      clip-path: polygon(0 0, 100% 0, 100% 100%, 13% 100%, 0 84%);
    }
    .stage__scene { position: absolute; left: 22%; right: 14%; top: 0; bottom: 0; z-index: 1; }
    .stage__kicker { position: absolute; top: 2.2rem; left: 2.2rem; margin: 0; font-size: .85rem; font-weight: 500; z-index: 2; opacity: .9; }
    .stage__keys { position: absolute; top: 5.5rem; left: 2.2rem; margin: 0; font-weight: 700; font-size: 1.35rem; line-height: 1.2; z-index: 2; padding-top: 1rem; width: 12rem; border-top: 1px solid rgba(255,255,255,.6); }
    .stage__glass { position: absolute; left: 50%; top: 42%; transform: translate(-50%, -50%); width: 260px; z-index: 2; padding: 1.4rem 1.4rem 1.6rem; text-align: center; color: #fff; background: rgba(255,255,255,.2); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,.35); border-radius: 22px; box-shadow: 0 30px 60px -30px rgba(15,60,100,.5); }
    .stage__glass app-gauge-ring { width: 120px; margin: 0 auto; }
    .stage__glass p { color: #fff; font-size: .85rem; margin: .8rem 0 0; line-height: 1.45; }

    .stage__copy { position: absolute; right: 3rem; bottom: 3rem; width: min(440px, 40%); z-index: 2; }
    .stage__copy h1 { color: #ffffff; font-size: clamp(2.6rem, 4.6vw, 4.4rem); text-transform: none; margin: 0 0 1rem; }
    .stage__copy .lead { color: #fff; text-shadow: 0 1px 12px rgba(15,60,100,.5); font-size: 1rem; margin: 0 0 1.6rem; }
    .stage__actions { display: flex; gap: .8rem; flex-wrap: wrap; }
    .stage__card { position: absolute; left: 3.5rem; bottom: 3rem; z-index: 3; }
    .btn--light { color: #ffffff; border-color: rgba(255,255,255,.85); }
    .btn--light:hover { background: #ffffff; color: var(--ink); border-color: #ffffff; }
    .btn--solid { background: var(--ink); color: #ffffff; }
    .btn--solid:hover { background: var(--accent); color: #fff; }

    .pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin-top: clamp(2rem, 4vw, 3rem); }
    .pillar { padding: 0 2rem 0 0; margin-right: 2rem; border-right: 1px solid var(--line); }
    .pillar:last-child { border-right: 0; margin-right: 0; }
    .pillar__num { font-family: var(--display); font-weight: 800; font-size: 2.4rem; color: var(--accent); display: block; line-height: 1; margin-bottom: .6rem; }
    .pillar h3 { font-size: 1.4rem; }
    .pillar p { font-size: .95rem; }

    .marquee { background: var(--accent); color: #ffffff; overflow: hidden; white-space: nowrap; padding: 1rem 0; margin-top: clamp(3rem, 6vw, 5rem); }
    .marquee__track { display: inline-flex; gap: 2.5rem; animation: slide 38s linear infinite; font-family: var(--display); font-size: 1.5rem; font-weight: 700; text-transform: none; letter-spacing: 0.06em; }
    .marquee__track span::after { content: '✳'; margin-left: 2.5rem; opacity: .7; }
    @keyframes slide { to { transform: translateX(-50%); } }

    .head { margin-bottom: clamp(2.5rem, 5vw, 4rem); max-width: 720px; }
    .head--row { max-width: none; display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
    .sector-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
    .card { background: #ffffff; border: 1px solid var(--line); border-radius: 6px; padding: 2rem; transition: transform .3s ease, box-shadow .3s ease, border-color .3s; }
    .card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -22px rgba(20,20,20,.35); border-color: rgba(47,143,214,.5); }
    .card h3 { margin-top: 1.2rem; font-size: 1.5rem; }
    .card p { font-size: 0.98rem; }
    .card__icon { width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%; background: rgba(47,143,214,.12); color: var(--accent-deep); font-size: 1.5rem; }
    .sector--wide { grid-column: span 2; }
    .sector ul { list-style: none; padding: 0; margin: 1rem 0 1.4rem; display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .more { font-weight: 600; text-decoration: none; color: var(--accent-deep); }
    .more:hover { text-decoration: underline; }

    .why__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.12); }
    .why__item { background: var(--ink); padding: 2.2rem 1.8rem 2.6rem; }
    .why__num { font-family: var(--display); font-weight: 800; font-size: 3rem; color: var(--accent-2); line-height: 1; display: block; margin-bottom: 1.4rem; }
    .why__item h3 { font-size: 1.35rem; }

    .projects { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
    .project { padding: 0; overflow: hidden; }
    .project__visual { height: 200px; position: relative; display: flex; align-items: flex-end; padding: 1.2rem; }
    .project__visual span { font-family: var(--display); font-weight: 800; font-size: 2.6rem; color: rgba(255,255,255,.85); line-height: 1; }
    .project__body { padding: 1.8rem 2rem 2.2rem; }
    .project__body .eyebrow { font-size: 0.8rem; margin-bottom: 0.5rem; }
    .project__body h3 { font-size: 1.7rem; }

    .cta { background: var(--accent); color: #ffffff; padding: clamp(3.5rem, 7vw, 5.5rem) 0; }
    .cta__inner { display: flex; justify-content: space-between; align-items: center; gap: 2rem; flex-wrap: wrap; }
    .cta h2 { color: #ffffff; margin: 0; }
    .cta__btn { color: #ffffff; border-color: #ffffff; }
    .cta__btn:hover { background: #ffffff; color: var(--accent-deep); border-color: #ffffff; }

    @media (max-width: 960px) {
      .stage__panel { min-height: 0; height: auto; display: flex; flex-direction: column; gap: 1.5rem; padding: 2rem 1.5rem 2.5rem; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 97%); }
      .stage__scene, .stage__keys, .stage__kicker, .stage__copy, .stage__card { position: relative; inset: auto; left: auto; right: auto; top: auto; bottom: auto; width: auto; transform: none; }
      .stage__scene { height: 320px; }
      .stage__copy h1 { font-size: 2.6rem; }
      
      .stage__card { margin-inline: auto; }
      .sector-grid { grid-template-columns: 1fr 1fr; }
      .why__grid { grid-template-columns: 1fr 1fr; }
      .pillars { grid-template-columns: 1fr; gap: 2rem; }
      .pillar { border-right: 0; padding: 0; margin: 0; }
    }
    @media (max-width: 640px) {
      .sector-grid, .projects, .why__grid { grid-template-columns: 1fr; }
      .sector--wide { grid-column: auto; }
      .stage__gauges { flex-wrap: wrap; }
    }
  `,
})
export class HomePage {
  readonly sectors = SECTORS;
  readonly pillars = SECTORS.slice(0, 3);
  readonly projects = PROJECTS.slice(0, 2);
  readonly marquee = ['Vidéosurveillance', 'Télécoms', 'Solaire', 'ERP', 'Cybersécurité', 'Infogérance'];
  readonly why = [
    { title: 'Un interlocuteur unique', text: "De l'étude au MCO, un seul chef de projet pour piloter sécurité, réseaux, énergie et IT." },
    { title: 'Conçu pour les sites isolés', text: 'Autonomie énergétique, liaisons radio et équipements dimensionnés pour des conditions réelles.' },
    { title: 'Maintenance réactive', text: 'Des interventions rapides sur tout le territoire, avec des contrats de maintenance adaptés.' },
    { title: 'Sécurité de bout en bout', text: "De la protection physique des sites à la protection des données, le même niveau d'exigence." },
  ];
}
