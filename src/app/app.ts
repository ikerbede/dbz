import { Component } from '@angular/core';
import { Characters } from './characters/characters';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Characters],
  templateUrl: './app.html',
})
export class App {}