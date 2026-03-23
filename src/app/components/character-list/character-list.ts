import { Component, inject, OnInit, signal } from '@angular/core';
import { CharacterCard } from '../character-card/character-card';
import { Character } from '../../models/character.model';
import { CharacterService } from '../../services/character.service';

@Component({
  selector: 'app-character-list',
  imports: [CharacterCard],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss',
})
export class CharacterList implements OnInit {
  private readonly characterService = inject(CharacterService);

  characters = signal<Character[]>([]);
  currentPage = signal(1);
  totalPages = signal(1);
  loading = signal(false);

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters() {
    this.loading.set(true);
    this.characterService.getCharacters(this.currentPage()).subscribe({
      next: (response) => {
        this.characters.set(response.items);
        this.totalPages.set(response.meta.totalPages);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    this.loadCharacters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
