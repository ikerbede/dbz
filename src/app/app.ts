import { Component, signal } from '@angular/core';
import { ListePersonnages } from './composants/liste-personnages/liste-personnages';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListePersonnages],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  titre = signal('Dragon Ball Wiki');
}
