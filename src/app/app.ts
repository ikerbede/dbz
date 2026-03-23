import { Component, signal } from '@angular/core';
import { CharactersComponent } from './characters/characters';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CharactersComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
 
}
