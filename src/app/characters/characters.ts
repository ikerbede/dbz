import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Character } from '../models/character';

@Component({
  selector: 'app-characters',
  imports: [],
  templateUrl: './characters.html',
  styleUrl: './characters.scss',
})
export class CharactersComponent {
  private readonly http = inject(HttpClient);
  characters = signal<Character[]>([]);
  constructor() {
    this.http
      .get<{ items: Character[] }>('https://dragonball-api.com/api/characters?limit=100')
      .subscribe((response) => {
        this.characters.set(response.items);
      });
      
  }
}

