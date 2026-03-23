export interface Character {
    id: number;
    name: string;
    image: string;
    description: string;
    race: string;
    gender: string;
    affiliation: string;
    ki: string;
    maxKi: string;
  }
  
  export interface ApiResponse {
    items: Character[];
  }