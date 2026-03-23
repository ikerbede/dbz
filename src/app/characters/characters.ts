import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Character, CharacterResponse } from '../models/character';
import { map } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-characters',
  imports: [AsyncPipe],
  templateUrl: './characters.html',
  styleUrl: './characters.scss',
})
export class Characters implements OnInit {
  private readonly http = inject(HttpClient);

  pageActuelle = signal(1);

  characters$!: Observable<Character[]>;

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters() {
    this.characters$ = this.http.get<CharacterResponse>(`https://dragonball-api.com/api/characters?page=${this.pageActuelle()}&limit=9`).pipe(
      map((response) => response.items)
    );
  }

  changerPage(nbPage: number) {
    this.pageActuelle.update(page => page + nbPage);
    this.loadCharacters();
  }
}
