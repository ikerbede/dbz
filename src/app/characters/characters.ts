import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Filters } from '../filters/filters';
import { Character } from '../models/character';
import { CharacterListResponse } from '../models/character-list-response';

@Component({
  selector: 'app-characters',
  imports: [Filters, RouterLink],
  templateUrl: './characters.html',
  styleUrl: './characters.scss',
})
export class Characters implements OnInit {
  private readonly http = inject(HttpClient);

  // Valeur du filtre texte partagee avec le composant de filtre.
  filterTerm = signal('');
  // Liste complete recuperee depuis l'API Dragon Ball.
  characters = signal<Character[]>([]);
  // Message d'erreur si l'appel API echoue.
  errorMessage = signal('');
  // Flag de chargement pour l'etat de la page.
  loading = signal(false);

  // Liste derivee appliquee au filtre saisi.
  filteredCharacters = computed(() => {
    const search = this.filterTerm().trim().toLowerCase();

    if (!search) {
      return this.characters();
    }

    return this.characters().filter((character) =>
      character.name.toLowerCase().includes(search),
    );
  });

  constructor() {
    effect(() => {
      // Force l'evaluation reactive du filtre en amont des affichages derives.
      this.filteredCharacters();
    });
  }

  ngOnInit(): void {
    void this.loadCharacters();
  }

  onFilterChange(value: string): void {
    this.filterTerm.set(value);
  }

  private async loadCharacters(): Promise<void> {
    this.loading.set(true);
    this.errorMessage.set('');

    try {
      const data = await firstValueFrom(
        this.http.get<CharacterListResponse>('https://dragonball-api.com/api/characters?limit=100'),
      );

      this.characters.set(data.items ?? []);
    } catch {
      this.errorMessage.set('Impossible de charger la liste des personnages.');
    } finally {
      this.loading.set(false);
    }
  }
}
