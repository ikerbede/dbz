import { HttpClient } from '@angular/common/http';
import { Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CharacterDetailsResponse } from '../models/character-details-response';

@Component({
  selector: 'app-character-details',
  imports: [RouterLink],
  templateUrl: './character-details.html',
  styleUrl: './character-details.scss',
})
export class CharacterDetails {
  private readonly http = inject(HttpClient);

  // Parametre route /characters/:id injecte automatiquement.
  id = input<string>('');
  // Personnage complet de la page details.
  character = signal<CharacterDetailsResponse | null>(null);
  loading = signal(false);
  errorMessage = signal('');

  constructor() {
    effect(() => {
      const routeId = this.id();

      if (!routeId) {
        this.character.set(null);
        return;
      }

      void this.loadCharacter(routeId);
    });
  }

  private async loadCharacter(routeId: string): Promise<void> {
    this.loading.set(true);
    this.errorMessage.set('');

    try {
      const data = await firstValueFrom(
        this.http.get<CharacterDetailsResponse>(`https://dragonball-api.com/api/characters/${routeId}`),
      );

      this.character.set(data);
    } catch {
      this.errorMessage.set('Impossible de charger les details du personnage.');
      this.character.set(null);
    } finally {
      this.loading.set(false);
    }
  }
}
