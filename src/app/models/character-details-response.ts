import { Character } from './character';

export interface Planet {
  id: number;
  name: string;
  isDestroyed: boolean;
  description: string;
  image: string;
}

export interface Transformation {
  id: number;
  name: string;
  image: string;
  ki: string;
}

export interface CharacterDetailsResponse extends Character {
  originPlanet?: Planet;
  transformations: Transformation[];
}
