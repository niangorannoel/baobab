import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Carte de saisie qui glisse dans le hero, comme le panneau « Enter your phone number » de la référence. */
@Component({
  selector: 'app-contact-card',
  imports: [RouterLink],
  template: `
    <div class="card">
      <p class="card__title">Un projet industriel ?</p>
      <p class="card__hint">Laissez votre email, nous revenons vers vous sous deux jours ouvrés.</p>
      <label class="sr-only" for="hero-email">Email professionnel</label>
      <input id="hero-email" type="email" placeholder="vous@entreprise.ci" [value]="email" (input)="email = $any($event.target).value" autocomplete="email" />
      <a class="btn btn--primary" routerLink="/contact" [queryParams]="{ email: email || null }">Demander un devis →</a>
    </div>
  `,
  styles: `
    .card { width: min(320px, 90vw); background: #fff; border-radius: 10px; padding: 1.5rem; box-shadow: 0 30px 60px -30px rgba(20,20,20,.45); animation: slideIn 1s .8s cubic-bezier(.2,.8,.2,1) both; }
    .card__title { font-family: var(--display); font-size: 1.4rem; font-weight: 700; text-transform: uppercase; margin: 0 0 .3rem; color: var(--ink); }
    .card__hint { font-size: .82rem; margin: 0 0 1rem; }
    input { width: 100%; font: inherit; padding: .8rem .9rem; border: 1.5px solid var(--line); border-radius: 6px; margin-bottom: .9rem; background: var(--paper); }
    input:focus { outline: none; border-color: var(--orange); }
    .btn { display: block; text-align: center; padding: .85rem 1rem; border-radius: 6px; background: linear-gradient(90deg, var(--orange), var(--gold)); color: #fff; font-family: var(--display); font-weight: 700; font-size: 1.05rem; text-transform: uppercase; letter-spacing: .05em; text-decoration: none; }
    .btn:hover { filter: brightness(1.05); }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    @keyframes slideIn { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: none; } }
  `,
})
export class ContactCardComponent {
  email = '';
}
