

export interface Personaje {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;

  origin: {
    name: string;
  };

  location: {
    name: string;
  };

  episode: string[];
  url: string;
  created: string;
}


export interface RespuestaApi {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Personaje[];
}

export interface NuevoPost {
  title: string;
  body: string;
  userId: number;
}

export interface PostCreado extends NuevoPost {
  id: number;
}
