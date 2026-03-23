import { Routes } from '@angular/router';
import { Characters } from './characters/characters';
import { CharacterDetails } from './character-details/character-details';

export const routes: Routes = [
	{
		path: '',
		redirectTo: 'characters',
		pathMatch: 'full',
	},
	{
		path: 'characters',
		component: Characters,
	},
	{
		path: 'characters/:id',
		component: CharacterDetails,
	},
	{
		path: '**',
		redirectTo: 'characters',
	},
];
