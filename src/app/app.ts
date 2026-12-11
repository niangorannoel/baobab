import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar';
import { FooterComponent } from './components/footer';
import { IntroComponent } from './components/intro';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, IntroComponent],
  templateUrl: './app.html',
})
export class App {
  readonly introDone = signal(false);
}
