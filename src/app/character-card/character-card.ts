import { Component, Input } from '@angular/core';
import { Character } from '../character-list/character-list';

@Component({
  selector: 'app-character-card',
  standalone: true,
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss'
})
export class CharacterCard {
  @Input() character!: Character;
}