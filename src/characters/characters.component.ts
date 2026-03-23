import { Component, effect, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Character } from '../Models/character.model';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.scss',
})
export class CharactersComponent {
  private http = inject(HttpClient);

  characters$?: Observable<Character[]>;

  constructor() {
    effect(() => {
      this.characters$ = this.http
        .get('https://dragonball-api.com/api/characters?limit=58')
        .pipe(
          map(response => response)
        );
    });
  }
}