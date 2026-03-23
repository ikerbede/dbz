import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CharacterCard } from '../character-card/character-card';

export interface Character {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

interface ApiResponse {
  items: Character[];
}

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CharacterCard],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss'
})
export class CharacterList implements OnInit {

  characters = signal<Character[]>([]);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<ApiResponse>('https://dragonball-api.com/api/characters?page=1&limit=58').subscribe(
      (response) => this.characters.set(response.items)
    );
  }
}