import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListeSayan } from './liste-sayan/liste-sayan';
import { Sayan } from './models/sayan.model'

@Component({
  selector: 'app-root',
  imports: [ListeSayan],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dbz');
}
