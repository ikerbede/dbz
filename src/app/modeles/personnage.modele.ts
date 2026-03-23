export interface Personnage {
  id: number;
  name: string; // Gardé 'name' car vient de l'API
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

export interface ReponsePersonnages {
  items: Personnage[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: {
    self: string;
    next: string;
    previous: string;
    last: string;
  };
}
