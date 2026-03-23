import { Component, input } from '@angular/core';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-card',
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss',
})
export class CharacterCardComponent {
  readonly character = input.required<Character>();

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://dragonball-api.com/characters/goku_normal.webp';
  }
}
