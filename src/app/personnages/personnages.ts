import { Component, input } from '@angular/core';
import { Personnage } from '../models/personnage';

@Component({
  selector: 'app-personnages',
  imports: [],
  templateUrl: './personnages.html',
  styleUrl: './personnages.scss',
})
export class Personnages {
  personnages = input<Personnage[]>([]);
}
