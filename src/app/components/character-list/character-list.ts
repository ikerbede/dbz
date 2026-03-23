import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Character } from '../../models/character.model';
import { CharacterService } from '../../services/character.service';
import { CharacterCardComponent } from '../character-card/character-card';

@Component({
  selector: 'app-character-list',
  imports: [CharacterCardComponent],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss',
})
export class CharacterListComponent {
  private readonly characterService = inject(CharacterService);

  readonly currentPage = signal(1);
  readonly searchTerm = signal('');
  readonly skeletonArray = Array(12).fill(0);

  readonly charactersResource = rxResource({
    params: () => ({ page: this.currentPage(), limit: 12 }),
    stream: ({ params }) =>
      this.characterService.getCharacters(params.page, params.limit),
  });

  readonly isLoading = this.charactersResource.isLoading;
  readonly hasError = this.charactersResource.hasValue;

  readonly meta = computed(() => this.charactersResource.value()?.meta ?? null);

  readonly filteredCharacters = computed<Character[]>(() => {
    const items = this.charactersResource.value()?.items ?? [];
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return items;
    return items.filter(
      (c: Character) =>
        c.name.toLowerCase().includes(term) ||
        c.race.toLowerCase().includes(term) ||
        c.affiliation.toLowerCase().includes(term),
    );
  });

  readonly pageNumbers = computed<number[]>(() => {
    const total = this.meta()?.totalPages ?? 1;
    const current = this.currentPage();
    const pages: number[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    if (current > 3) pages.push(-1);
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
      pages.push(i);
    }
    if (current < total - 2) pages.push(-1);
    pages.push(total);
    return pages;
  });

  goToPage(page: number): void {
    const totalPages = this.meta()?.totalPages ?? 1;
    if (page < 1 || page > totalPages) return;
    this.currentPage.set(page);
    this.searchTerm.set('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  retry(): void {
    this.charactersResource.reload();
  }
}
