import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Characters } from './characters/characters'; 
import { HttpClient } from '@angular/common/http';
import { Character } from './models/character';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Characters],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('dbz');

  private readonly http = inject(HttpClient);

  private allCharacters: Character[] = [];
  readonly characters = signal(this.allCharacters);

  ngOnInit(): void {
    this.http.get<{ items: Character[] }>('https://dragonball-api.com/api/characters?limit=58').subscribe((response) => {
      this.allCharacters = response.items;
      this.characters.set(response.items);
    });
  }
}
