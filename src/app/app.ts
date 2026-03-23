import { Component, signal } from '@angular/core';
import { PersonnagesComponent } from './personnages/personnages'; 
import { FiltersComponent } from './filters/filters.component';

@Component({
  selector: 'app-root',
  imports: [PersonnagesComponent, FiltersComponent], 
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  currentSearchTerm = signal<string>('');
}