import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DragonBallService } from '../../services/dragon-ball.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-list',
  imports: [RouterLink],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss',
})
export class CharacterList implements OnInit {
  private dragonBallService = inject(DragonBallService);

  characters = signal<Character[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.dragonBallService.getCharacters().subscribe({
      next: (response) => {
        this.characters.set(response.items);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des personnages');
        this.loading.set(false);
      },
    });
  }
}
