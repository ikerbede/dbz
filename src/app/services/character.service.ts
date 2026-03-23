import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CharacterDetail, CharacterResponse } from '../models/character.model';

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://dragonball-api.com/api/characters';

  getCharacters(page = 1, limit = 12): Observable<CharacterResponse> {
    return this.http.get<CharacterResponse>(this.apiUrl, {
      params: { page, limit },
    });
  }

  getCharacter(id: number): Observable<CharacterDetail> {
    return this.http.get<CharacterDetail>(`${this.apiUrl}/${id}`);
  }
}
