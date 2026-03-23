import { Component, inject, signal } from '@angular/core';
import { Character } from '../models/character';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-characters',
  imports: [],
  templateUrl: './characters.html',
  styleUrl: './characters.scss',
})
export class Characters {
  private readonly httpClient = inject(HttpClient);

  characters = signal<Character[]>([]);

  constructor() {
    this.httpClient.get<{items: Character[]}>('https://dragonball-api.com/api/characters?limit=100')
    .subscribe((response) => {
        this.characters.set(response.items);
      });
  }
}
