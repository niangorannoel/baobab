import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../directives/reveal';

@Component({
  selector: 'app-a-propos-page',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="page-head">
      <div class="wrap">
        <p class="eyebrow">À propos</p>
        <h1>Un intégrateur<br />enraciné en Afrique.</h1>
        <p class="lead">Baobab Technology accompagne les industriels, opérateurs et acteurs des mines dans la réussite de leurs infrastructures, depuis Abidjan.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div appReveal>
          <p class="eyebrow">Notre mission</p>
          <h2>Relier le terrain<br />et le numérique.</h2>
        </div>
        <div appReveal>
          <p class="lead">
            Un site isolé, une mine ou une usine ont besoin d'un système qui fonctionne sans interruption. Nous réunissons sécurité électronique,
            télécoms, énergie, ERP et cybersécurité pour que vos projets ne soient plus découpés entre plusieurs prestataires.
          </p>
          <p>Notre force : des équipes qui connaissent les contraintes locales, du raccordement en zone difficile à la maintenance quotidienne.</p>
        </div>
      </div>
    </section>

    <section class="section section--dark">
      <div class="wrap">
        <header class="head" appReveal>
          <p class="eyebrow">Notre méthode</p>
          <h2>De l'étude<br />à l'exploitation.</h2>
        </header>
        <ol class="steps">
          @for (s of steps; track s.title; let i = $index) {
            <li appReveal>
              <span class="steps__n">0{{ i + 1 }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="wrap values">
        @for (v of values; track v.title) {
          <div appReveal>
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </div>
        }
      </div>
      <div class="wrap cta-line">
        <p>Travaillons ensemble.</p>
        <a routerLink="/contact" class="btn btn--primary">Nous contacter</a>
      </div>
    </section>
  `,
  styles: `
    .page-head { padding: clamp(3.5rem, 8vw, 6rem) 0 clamp(2.5rem, 5vw, 4rem); border-bottom: 1px solid var(--line); }
    .page-head h1 { color: var(--ink); }
    .split { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
    .head { margin-bottom: 3.5rem; max-width: 720px; }
    .steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.12); counter-reset: none; }
    .steps li { background: var(--ink); padding: 2.2rem 1.8rem 2.6rem; }
    .steps__n { font-family: var(--display); font-weight: 800; font-size: 3rem; color: var(--accent-2); line-height: 1; display: block; margin-bottom: 1.2rem; }
    .steps h3 { color: #ffffff; font-size: 1.35rem; }
    .values { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem; }
    .values div { border-top: 2px solid var(--accent); padding-top: 1.4rem; }
    .cta-line { display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; flex-wrap: wrap; margin-top: 4.5rem; padding-top: 2.5rem; border-top: 1px solid var(--line); }
    .cta-line p { font-family: var(--display); font-size: 1.8rem; text-transform: none; font-weight: 700; color: var(--ink); margin: 0; }
    @media (max-width: 900px) {
      .split, .values { grid-template-columns: 1fr; }
      .steps { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 560px) { .steps { grid-template-columns: 1fr; } }
  `,
})
export class AProposPage {
  readonly steps = [
    { title: 'Diagnostic', text: 'Audit du site, des usages et des contraintes (accès, énergie, connectivité, réglementation).' },
    { title: 'Conception', text: "Architecture technique, dimensionnement et chiffrage transparent avant tout engagement." },
    { title: 'Déploiement', text: 'Installation par nos équipes, recette et formation de vos collaborateurs.' },
    { title: 'Maintenance', text: "Supervision, MCO et évolutions dans la durée, avec des interventions rapides." },
  ];
  readonly values = [
    { title: 'Fiabilité', text: "Des systèmes pensés pour tenir dans la durée, même loin des grands centres." },
    { title: 'Transparence', text: 'Un interlocuteur clair, des engagements écrits et un suivi de chantier partagé.' },
    { title: 'Proximité', text: "Des équipes présentes en Côte d'Ivoire et sur la sous-région." },
  ];
}
