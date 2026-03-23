import { Component, effect, inject, input } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Personnage } from '../models/personnage';
import { map, Observable, of } from 'rxjs';
import { PersonnageDetailsResponse } from '../models/personnage-details-responses'; 
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-personnages-details',
  imports: [AsyncPipe],
  templateUrl: './personnages-details.html',
  styleUrl: './personnages-details.scss',
})
export class PersonnagesDetails {
  private readonly http = inject(HttpClient);

  personnage = input.required<Personnage>();

  personnage$: Observable<Personnage | undefined> = of(undefined);

  constructor() {
    effect(() => this.personnage$ = this.getPersonnageDetails(this.personnage()));
  }

  private getPersonnageDetails(personnage: Personnage): Observable<Personnage> {
    return this.http
      .get<Personnage>(`https://dragonball-api.com/api/characters/${personnage.id}`);
  }
}