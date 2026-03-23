import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, CharacterResponse } from '../models/character.model';

@Injectable({
  providedIn: 'root',
})
export class CharacterService {
  private readonly apiUrl = 'https://dragonball-api.com/api';
  private readonly http = inject(HttpClient);

  getCharacters(page: number = 1, limit: number = 12): Observable<CharacterResponse> {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http.get<CharacterResponse>(`${this.apiUrl}/characters`, { params });
  }

  getCharacterById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/characters/${id}`);
  }
}
