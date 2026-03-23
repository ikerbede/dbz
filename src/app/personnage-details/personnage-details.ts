import { Component, input, effect, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PersonnageDetails } from '../models/personnage';

@Component({
  selector: 'app-personnage-details',
  imports: [],
  templateUrl: './personnage-details.html',
  styleUrl: './personnage-details.scss'
})
export class PersonnageDetailsComponent {
  personnage = input<PersonnageDetails | undefined>();
  private http = inject(HttpClient);

  constructor() {
    effect(() => {
      const current = this.personnage();
      
      if (current && !current.originPlanet) {
        const url = `https://dragonball-api.com/api/characters/${current.id}`;
        
        this.http.get<PersonnageDetails>(url).subscribe(data => {
          current.originPlanet = data.originPlanet;
          current.transformations = data.transformations;
        });
      }
    });
  }
}