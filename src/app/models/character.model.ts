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

export interface Character {
  id: number;
  name: string;
  ki: string;
  maxki: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

// hacemos herencia para no hacer otro de mas
export interface CharacterDetail extends Character {
  originPlanet: Planet;
  transformations: Transformation[];
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: {
    first: string;
    previous: string;
    next: string;
    last: string;
  };
}
