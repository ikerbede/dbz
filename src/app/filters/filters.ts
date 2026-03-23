import { Component, output } from '@angular/core';

@Component({
  selector: 'app-filters',
  imports: [],
  templateUrl: './filters.html',
  styleUrl: './filters.scss',
})
export class Filters {
  // Emit la valeur du champ de recherche vers le composant parent.
  filterChange = output<string>();

  onFilterInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.filterChange.emit(target.value);
  }
}
