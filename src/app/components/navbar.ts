import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_LINKS } from '../data/site';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="nav" [class.nav--open]="open()">
      <div class="wrap nav__inner">
        <a routerLink="/" class="brand" (click)="open.set(false)" aria-label="Baobab Technology, accueil">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="19" fill="#2f8fd6" />
            <path d="M20 31V19 M20 19c-6-1-9-5-9-9 4 0 7 2 9 5 2-3 5-5 9-5 0 4-3 8-9 9z" fill="none" stroke="#0f1b26" stroke-width="2.2" stroke-linecap="round" />
          </svg>
          <span>Baobab<em>Technology</em></span>
        </a>

        <button class="burger" type="button" [attr.aria-expanded]="open()" aria-controls="menu" (click)="open.set(!open())">
          <span class="sr-only">Menu</span>
          <i></i><i></i>
        </button>

        <nav id="menu" class="menu" aria-label="Navigation principale">
          @for (link of links; track link.path) {
            <a [routerLink]="link.path" routerLinkActive="is-active" (click)="open.set(false)">{{ link.label }}</a>
          }
          <a routerLink="/contact" class="btn btn--primary nav__cta" (click)="open.set(false)">Demander un devis</a>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .nav { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
    .nav__inner { display: flex; align-items: center; justify-content: space-between; height: 76px; }
    .brand { display: flex; align-items: center; gap: 0.7rem; text-decoration: none; font-family: var(--display); font-weight: 700; font-size: 1.25rem; letter-spacing: -0.01em; }
    .brand svg { width: 38px; height: 38px; }
    .brand em { font-style: normal; color: var(--accent); margin-left: 0.25em; }
    .menu { display: flex; align-items: center; gap: 2.2rem; }
    .menu > a:not(.btn) { text-decoration: none; font-weight: 500; font-size: 0.95rem; position: relative; padding: 0.4rem 0; }
    .menu > a:not(.btn)::after { content: ''; position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform .25s ease; }
    .menu > a:not(.btn):hover::after, .menu > a.is-active::after { transform: scaleX(1); }
    .nav__cta { padding: 0.7rem 1.3rem; font-size: 0.95rem; text-decoration: none; border-radius: 0; background: #fff; color: var(--ink); clip-path: polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px); }
    .nav__cta:hover { background: var(--accent); color: #fff; }
    .burger { display: none; background: none; border: 0; width: 44px; height: 44px; cursor: pointer; }
    .burger i { display: block; width: 24px; height: 2px; background: var(--ink); margin: 6px auto; transition: transform .2s; }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    @media (max-width: 880px) {
      .burger { display: block; }
      .menu { position: absolute; top: 76px; left: 0; right: 0; flex-direction: column; align-items: stretch; gap: 0; padding: 1rem 1.5rem 1.5rem; background: var(--paper); border-bottom: 1px solid var(--line); transform: translateY(-120%); transition: transform .3s ease; visibility: hidden; }
      .nav--open .menu { transform: none; visibility: visible; }
      .menu > a:not(.btn) { padding: 1rem 0; border-bottom: 1px solid var(--line); }
      .menu > a:not(.btn)::after { display: none; }
      .nav__cta { margin-top: 1rem; }
    }
  `,
})
export class NavbarComponent {
  readonly links = NAV_LINKS;
  readonly open = signal(false);
}
