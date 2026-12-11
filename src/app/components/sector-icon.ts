import { Component, input } from '@angular/core';
import { SectorIcon } from '../data/sectors';

const PATHS: Record<SectorIcon, string> = {
  security: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z M9 12l2 2 4-4',
  telecom: 'M12 21V11 M8 21l4-10 4 10 M5.5 8.5a9 9 0 0 1 13 0 M8.5 11.5a5 5 0 0 1 7 0',
  energy: 'M12 7a5 5 0 1 1-.01 0 M12 1v3 M12 20v3 M1 12h3 M20 12h3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1',
  erp: 'M4 20V11 M10 20V4 M16 20v-6 M22 20H2',
  cyber: 'M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v10H5z M12 15v2',
};

@Component({
  selector: 'app-sector-icon',
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path [attr.d]="path" />
    </svg>
  `,
  styles: `:host { display: inline-block; width: 1em; height: 1em; } svg { width: 100%; height: 100%; }`,
})
export class SectorIconComponent {
  readonly name = input.required<SectorIcon>();
  get path(): string {
    return PATHS[this.name()];
  }
}
