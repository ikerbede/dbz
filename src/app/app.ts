import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Personnage } from './models/personnage';
import { Personnages } from './personnages/personnages';

@Component({
  selector: 'app-root',
  imports: [Personnages],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  private allPersonnages: Personnage[] = [];
  readonly personnages = signal(this.allPersonnages);

  ngOnInit(): void {
    this.http.get<{ items: Personnage[] }>('https://dragonball-api.com/api/characters?limit=100').subscribe((response) => {
      this.allPersonnages = response.items;
      this.personnages.set(response.items);
    });
  }
}
