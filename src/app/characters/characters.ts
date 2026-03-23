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
  
  // Signal pour stocker le personnage cliqué [cite: 34, 299]
  selectedCharacter = signal<Character | null>(null);

  constructor() {
    this.http.get<ApiResponse>('https://dragonball-api.com/api/characters?limit=58')
      .subscribe(res => {
        this.characters.set(res.items);
      });
  }

  // Méthode déclenchée au clic 
  selectCharacter(char: Character): void {
    this.selectedCharacter.set(char);
  }

  // Pour revenir à la liste
  backToList(): void {
    this.selectedCharacter.set(null);
  }
}