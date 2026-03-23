export interface Personnage {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
  deletedAt: string | null;
}

export interface Meta {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
}

export interface Links {
    first: string;
    last: string;
    next: string;
    previous: string;
}

export interface PersonnageDetailsResponse {
  items: Personnage[];
  meta: Meta;
  links: Links;
}