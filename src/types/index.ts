export interface Character {
  id: string;
  name: string;
  role: string;
  house: string | null;
  bloodStatus: string | null;
  species: string;
  gender: string;
  birthDate: string | null;
  deathDate: string | null;
  actor: string | null;
  image: string | null;
  description: string;
}

export interface House {
  id: string;
  name: string;
  founder: string;
  colors: { primary: string; secondary: string };
  animal: string;
  element: string;
  commonRoom: string;
  description: string;
}

export interface Spell {
  id: string;
  name: string;
  incantation: string;
  type: string;
  effect: string;
  light: string | null;
  description: string;
}

export type RootStackParamList = {
  Home: undefined;
  CharacterDetail: { id: string };
  HouseDetail: { id: string };
  SpellDetail: { id: string };
  Spells: undefined;
  Search: undefined;
}
