import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Character, ApiResponse } from '../models/character';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [],
  templateUrl: './characters.html',
  styleUrl: './characters.scss'
})
export class Characters {
  private http = inject(HttpClient);
  characters = signal<Character[]>([]);
  selectedCharacter = signal<Character | null>(null);

  constructor() {
    this.http.get<ApiResponse>('https://dragonball-api.com/api/characters?limit=58')
      .subscribe(res => this.characters.set(res.items));
  }

  selectCharacter(char: Character): void {
    this.selectedCharacter.set(char);
    window.scrollTo({ top: 0});
  }

  backToList(): void {
    this.selectedCharacter.set(null);
  }
}