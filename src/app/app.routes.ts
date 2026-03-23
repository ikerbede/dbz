import { Routes } from '@angular/router';
import { CharacterList } from './components/character-list/character-list';
import { CharacterDetailComponent } from './components/character-detail/character-detail';

export const routes: Routes = [
  { path: '', component: CharacterList },
  { path: 'character/:id', component: CharacterDetailComponent },
];
