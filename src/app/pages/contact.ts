import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SECTORS } from '../data/sectors';
import { SITE } from '../data/site';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule],
  template: `
    <section class="page-head">
      <div class="wrap">
        <p class="eyebrow">Contact</p>
        <h1>Parlons de<br />votre projet.</h1>
        <p class="lead">Décrivez votre besoin, nous revenons vers vous sous deux jours ouvrés.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap layout">
        <aside class="info">
          <h3>Coordonnées</h3>
          <p><strong>Téléphone</strong><a [href]="'tel:' + phoneHref">{{ phone }}</a><a [href]="'tel:' + secondaryHref">{{ secondaryPhone }}</a></p>
          <p><strong>Email</strong><a [href]="'mailto:' + email">{{ email }}</a></p>
          <p><strong>Adresse</strong>{{ address }}</p>
        </aside>

        <div class="form-wrap">
          @if (sent()) {
            <div class="success" role="status">
              <h3>Merci, votre demande est bien reçue.</h3>
              <p>Un membre de notre équipe vous répondra prochainement.</p>
              <button type="button" class="btn btn--ghost" (click)="reset()">Envoyer une autre demande</button>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <div class="row">
                <label>Nom complet *
                  <input formControlName="name" autocomplete="name" />
                  @if (touched('name') && form.controls.name.invalid) { <small>Indiquez votre nom.</small> }
                </label>
                <label>Entreprise
                  <input formControlName="company" autocomplete="organization" />
                </label>
              </div>
              <div class="row">
                <label>Email *
                  <input formControlName="email" type="email" autocomplete="email" />
                  @if (touched('email') && form.controls.email.invalid) { <small>Adresse email invalide.</small> }
                </label>
                <label>Téléphone
                  <input formControlName="phone" type="tel" autocomplete="tel" />
                </label>
              </div>
              <label>Domaine concerné
                <select formControlName="sector">
                  <option value="">Choisir un domaine</option>
                  @for (s of sectors; track s.id) {
                    <option [value]="s.id">{{ s.title }}</option>
                  }
                  <option value="autre">Autre / plusieurs domaines</option>
                </select>
              </label>
              <label>Votre projet *
                <textarea formControlName="message" rows="6" placeholder="Site, contraintes, délais, volume..."></textarea>
                @if (touched('message') && form.controls.message.invalid) { <small>Décrivez brièvement votre besoin (10 caractères minimum).</small> }
              </label>
              <button type="submit" class="btn btn--primary">Envoyer la demande</button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .page-head { padding: clamp(3.5rem, 8vw, 6rem) 0 clamp(2.5rem, 5vw, 4rem); border-bottom: 1px solid var(--line); }
    .page-head h1 { color: var(--ink); }
    .layout { display: grid; grid-template-columns: 1fr 2fr; gap: clamp(2rem, 6vw, 5rem); }
    .info h3 { font-size: 1.6rem; }
    .info p { display: flex; flex-direction: column; gap: 0.2rem; margin-bottom: 1.6rem; }
    .info strong { font-family: var(--display); text-transform: none; letter-spacing: .1em; color: var(--accent-deep); font-size: .95rem; }
    .info a { color: var(--ink); text-decoration: none; font-weight: 500; }
    .info a:hover { color: var(--accent); }
    form { display: grid; gap: 1.2rem; background: #ffffff; border: 1px solid var(--line); border-radius: 6px; padding: clamp(1.5rem, 4vw, 2.6rem); }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; }
    label { display: grid; gap: 0.45rem; font-weight: 600; font-size: .92rem; color: var(--ink); }
    input, select, textarea { font: inherit; font-weight: 400; color: var(--ink); padding: 0.85rem 1rem; border: 1.5px solid var(--line); border-radius: var(--radius); background: var(--paper); }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 4px rgba(47,143,214,.15); }
    textarea { resize: vertical; }
    small { color: #b3261e; font-weight: 500; }
    button[type='submit'] { justify-self: start; }
    .success { background: #ffffff; border: 1px solid var(--line); border-left: 4px solid var(--accent); border-radius: 6px; padding: 2.4rem; }
    .success h3 { font-size: 1.8rem; }
    @media (max-width: 800px) { .layout, .row { grid-template-columns: 1fr; } }
  `,
})
export class ContactPage {
  private readonly fb = inject(FormBuilder);
  readonly sectors = SECTORS;
  readonly phone = SITE.phone;
  readonly phoneHref = SITE.phoneHref;
  readonly secondaryPhone = SITE.secondaryPhone;
  readonly secondaryHref = SITE.secondaryPhone.replace(/\s/g, '');
  readonly email = SITE.email;
  readonly address = SITE.address;

  readonly sent = signal(false);
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    sector: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  touched(field: 'name' | 'email' | 'message'): boolean {
    return this.submitted() || this.form.controls[field].touched;
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: relier à Firestore (collection "contacts") ou à une Cloud Function avant mise en production.
    this.sent.set(true);
  }

  reset(): void {
    this.form.reset();
    this.submitted.set(false);
    this.sent.set(false);
  }
}
