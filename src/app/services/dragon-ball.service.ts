import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, CharacterListResponse } from '../models/character.model';

@Injectable({
  providedIn: 'root',
})
export class DragonBallService {
  private http = inject(HttpClient);
  private apiUrl = 'https://dragonball-api.com/api';

  getCharacters(): Observable<CharacterListResponse> {
    return this.http.get<CharacterListResponse>(`${this.apiUrl}/characters?limit=50`);
  }

  getCharacter(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/characters/${id}`);
  }
}
