export interface Personnage {
  id: number;
  name: string;
  race: string;
  gender: string;
  ki: string;
  maxKi: string;
  image: string;
  description: string;
}

export interface PersonnageDetails extends Personnage {
  originPlanet?: {
    name: string;
    description: string;
    image: string;
  };
  transformations?: {
    name: string;
    ki: string;
    image: string;
  }[];
}

export interface ApiResponse {
  items: PersonnageDetails[];
}