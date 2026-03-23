import { Component, inject, OnInit, signal } from '@angular/core';
import { Personnages } from './personnages/personnages';
import { HttpClient } from '@angular/common/http';
import { Personnage } from './models/personnage';
import { PersonnageDetailsResponse } from './models/personnage-details-responses';

@Component({
  selector: 'app-root',
  imports: [Personnages],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  private allPersonnages: Personnage[] = [];
  readonly personnages = signal(this.allPersonnages);

  ngOnInit(): void {
    this.http.get<PersonnageDetailsResponse>('https://dragonball-api.com/api/characters?limit=100').subscribe((response) => {
      this.allPersonnages = response.items;
      this.personnages.set(this.allPersonnages);
    });
  }
}