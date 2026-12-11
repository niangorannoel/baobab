import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../data/site';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="wrap footer__grid">
        <div>
          <p class="footer__brand">Baobab<em>Technology</em></p>
          <p>{{ tagline }}</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <a routerLink="/expertises">Expertises</a>
          <a routerLink="/realisations">Réalisations</a>
          <a routerLink="/a-propos">À propos</a>
          <a routerLink="/contact">Contact</a>
        </div>
        <div>
          <h4>Contact</h4>
          <a [href]="'tel:' + phoneHref">{{ phone }}</a>
          <a [href]="'mailto:' + email">{{ email }}</a>
          <p>{{ address }}</p>
        </div>
      </div>
      <div class="wrap footer__bottom">
        <span>© {{ year }} Baobab Technology. Tous droits réservés.</span>
      </div>
    </footer>
  `,
  styles: `
    .footer { background: var(--ink); color: #bdb8ae; padding: 4.5rem 0 0; font-size: 0.95rem; }
    .footer__grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 3rem; padding-bottom: 3.5rem; }
    .footer__brand { font-family: var(--display); font-weight: 800; font-size: 1.6rem; text-transform: uppercase; color: #fff; margin: 0 0 0.6rem; }
    .footer__brand em { font-style: normal; color: var(--orange); margin-left: 0.25em; }
    .footer h4 { font-family: var(--display); font-size: 1rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--gold); margin-bottom: 1rem; }
    .footer a, .footer p { display: block; color: #bdb8ae; text-decoration: none; margin: 0 0 0.6rem; }
    .footer a:hover { color: #fff; }
    .footer__bottom { border-top: 1px solid rgba(255,255,255,0.1); padding: 1.4rem 0; font-size: 0.85rem; }
    @media (max-width: 760px) { .footer__grid { grid-template-columns: 1fr; gap: 2rem; } }
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly tagline = SITE.tagline;
  readonly phone = SITE.phone;
  readonly phoneHref = SITE.phoneHref;
  readonly email = SITE.email;
  readonly address = SITE.address;
}
