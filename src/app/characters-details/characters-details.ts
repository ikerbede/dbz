import { Component, input } from '@angular/core';
import { Character } from '../models/character';
import { JsonPipe } from '@angular/common';


@Component({
  selector: 'app-characters-details',
  imports: [JsonPipe],
  templateUrl: './characters-details.html',
  styleUrl: './characters-details.scss',
})
export class CharactersDetails {
  character = input.required<Character>();
}
