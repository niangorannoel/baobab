import { Component, OnInit, input, signal } from '@angular/core';
import { SectorIconComponent } from './sector-icon';
import { SectorIcon } from '../data/sectors';

/** Anneau animé (tracé progressif) avec icône et libellé, inspiré des jauges de la référence. */
@Component({
  selector: 'app-gauge-ring',
  imports: [SectorIconComponent],
  template: `
    <div class="gauge" [style.--delay]="delay() + 'ms'">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="gauge__track" cx="60" cy="60" r="52" />
        <circle class="gauge__value" cx="60" cy="60" r="52" [attr.stroke-dasharray]="circumference" [attr.stroke-dashoffset]="offset()" />
      </svg>
      <div class="gauge__icon"><app-sector-icon [name]="icon()" /></div>
      <p>{{ label() }}</p>
    </div>
  `,
  styles: `
    :host { display: block; }
    .gauge { position: relative; width: 100%; text-align: center; color: #ffffff; }
    svg { width: 100%; height: auto; aspect-ratio: 1; transform: rotate(-90deg); }
    circle { fill: none; stroke-width: 6; }
    .gauge__track { stroke: rgba(255,255,255,.22); }
    .gauge__value { stroke: #ffffff; stroke-linecap: round; transition: stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1) var(--delay, 0ms); }
    .gauge__icon { position: absolute; top: 40%; left: 50%; transform: translate(-50%, -50%); width: 40%; aspect-ratio: 1; display: grid; place-items: center; font-size: 1.5rem; }
    p { margin: .4rem 0 0; font-size: .85rem; font-weight: 600; color: #ffffff; }
  `,
})
export class GaugeRingComponent implements OnInit {
  readonly icon = input.required<SectorIcon>();
  readonly label = input.required<string>();
  readonly value = input(100);
  readonly delay = input(0);
  readonly circumference = 2 * Math.PI * 52;
  readonly drawn = signal(false);

  ngOnInit(): void {
    // Déclenche la transition après le premier rendu (sinon le tracé ne s'anime pas).
    setTimeout(() => this.drawn.set(true), 300 + this.delay());
  }

  offset(): number {
    return this.drawn() ? this.circumference * (1 - this.value() / 100) : this.circumference;
  }
}
