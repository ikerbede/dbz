import { Component, signal } from '@angular/core';
import { CharactersComponent } from '../characters/characters.component';

@Component({
  selector: 'app-root',
  imports: [ CharactersComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dbz');
}
