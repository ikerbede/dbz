import { Component, inject, signal, computed, input } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PersonnageDetails, ApiResponse } from '../models/personnage';
import { PersonnageDetailsComponent } from '../personnage-details/personnage-details';

@Component({
  selector: 'app-personnages',
  imports: [PersonnageDetailsComponent],
  templateUrl: './personnages.html',
  styleUrl: './personnages.scss'
})
export class PersonnagesComponent {
  searchTerm = input<string>('');
  private http = inject(HttpClient);

  personnages = signal<PersonnageDetails[]>([]);
  selectedPersonnage = signal<PersonnageDetails | undefined>(undefined);

  filteredPersonnages = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.personnages().filter(p => p.name.toLowerCase().includes(term));
  });

  constructor() {
    this.http.get<ApiResponse>('https://dragonball-api.com/api/characters?limit=50').subscribe(response => {
      this.personnages.set(response.items);
    });
  }
}