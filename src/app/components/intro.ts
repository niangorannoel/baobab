import { Component, OnDestroy, OnInit, output, signal } from '@angular/core';

/** Séquence d'intro plein écran, jouée une fois par session : une grande lettre par domaine. */
@Component({
  selector: 'app-intro',
  template: `
    @if (visible()) {
      <div class="intro" [class.intro--out]="leaving()" role="presentation" (click)="finish()">
        <div class="intro__stage">
          @for (step of steps; track step.letter; let i = $index) {
            @if (i === current()) {
              <div class="intro__step">
                <span class="intro__label">{{ step.label }}</span>
                <span class="intro__letter">{{ step.letter }}</span>
                <span class="intro__line"></span>
              </div>
            }
          }
        </div>
        <p class="intro__tag">Innovation · Sécurité · Autonomie · Durabilité</p>
        <button type="button" class="intro__skip" (click)="$event.stopPropagation(); finish()">Passer</button>
      </div>
    }
  `,
  styles: `
    .intro { position: fixed; inset: 0; z-index: 100; background: #fff; display: grid; place-items: center; transition: opacity .6s ease, transform .6s ease; cursor: pointer; }
    .intro--out { opacity: 0; transform: scale(1.03); pointer-events: none; }
    .intro__stage { position: relative; width: min(60vw, 520px); height: min(44vh, 380px); display: grid; place-items: center; }
    .intro__step { position: absolute; inset: 0; display: grid; place-items: center; animation: pop .55s cubic-bezier(.2,.8,.2,1) both; }
    .intro__letter { font-family: var(--display); font-weight: 800; font-size: clamp(9rem, 26vw, 19rem); line-height: .8; color: var(--ink); }
    .intro__label { position: absolute; top: 4%; right: 8%; font-family: var(--body); font-size: .75rem; letter-spacing: .14em; text-transform: uppercase; color: var(--orange-deep); }
    .intro__line { position: absolute; bottom: 6%; left: 0; width: 100%; height: 1px; background: var(--ink); transform-origin: left; animation: draw .7s .15s ease both; }
    .intro__tag { position: absolute; top: 2rem; left: 2rem; margin: 0; font-size: .8rem; font-weight: 600; color: var(--ink); }
    .intro__skip { position: absolute; bottom: 2rem; right: 2rem; background: none; border: 0; font: inherit; font-size: .85rem; color: var(--ink-soft); cursor: pointer; text-decoration: underline; }
    @keyframes pop { from { opacity: 0; transform: translateY(40px) scale(.92); } to { opacity: 1; transform: none; } }
    @keyframes draw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  `,
})
export class IntroComponent implements OnInit, OnDestroy {
  readonly done = output();
  readonly visible = signal(false);
  readonly leaving = signal(false);
  readonly current = signal(0);

  readonly steps = [
    { letter: 'S', label: 'Sécurité' },
    { letter: 'T', label: 'Télécoms' },
    { letter: 'É', label: 'Énergie' },
    { letter: 'E', label: 'ERP' },
    { letter: 'C', label: 'Cyber' },
    { letter: 'B', label: 'Baobab' },
  ];

  private timers: number[] = [];

  ngOnInit(): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sessionStorage.getItem('baobab-intro') || reduce) {
      this.done.emit();
      return;
    }
    sessionStorage.setItem('baobab-intro', '1');
    this.visible.set(true);
    this.steps.forEach((_, i) => {
      this.timers.push(window.setTimeout(() => this.current.set(i), i * 520));
    });
    this.timers.push(window.setTimeout(() => this.finish(), this.steps.length * 520 + 350));
  }

  finish(): void {
    if (!this.visible() || this.leaving()) return;
    this.leaving.set(true);
    this.timers.push(window.setTimeout(() => {
      this.visible.set(false);
      this.done.emit();
    }, 600));
  }

  ngOnDestroy(): void {
    this.timers.forEach((t) => clearTimeout(t));
  }
}
