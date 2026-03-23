import { Component, effect, input, signal } from '@angular/core';
import { Personnage } from '../models/personnage';
import { PersonnagesDetails } from '../personnages-details/personnages-details';

@Component({
  selector: 'app-personnages',
  imports: [PersonnagesDetails],
  templateUrl: './personnages.html',
  styleUrl: './personnages.scss',
})
export class Personnages {
  personnages = input<Personnage[]>();

  selectedPersonnage = signal<Personnage | undefined>(undefined);

  constructor() {
    effect(() => this.selectedPersonnage.set(this.personnages()?.[0]))
  }

  showDetails(personnage: Personnage) {
    this.selectedPersonnage.set(personnage);
  }
}
