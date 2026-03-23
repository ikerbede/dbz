import { Component, signal } from '@angular/core';
import { Characters } from './characters/characters';

@Component({
  selector: 'app-root',
  imports: [Characters],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
