import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DragonBallService } from '../../services/dragon-ball.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-detail',
  imports: [RouterLink],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.scss',
})
export class CharacterDetail implements OnInit {
  private dragonBallService = inject(DragonBallService);
  private route = inject(ActivatedRoute);

  character = signal<Character | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.dragonBallService.getCharacter(id).subscribe({
      next: (character) => {
        this.character.set(character);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Personnage non trouvé');
        this.loading.set(false);
      },
    });
  }
}
