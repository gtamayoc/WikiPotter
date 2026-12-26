import type {House} from '../types';

/** Catálogo local: hp-api no publica endpoint de casas. */
export const HOUSES: House[] = [
  {
    id: '1',
    name: 'Gryffindor',
    founder: 'Godric Gryffindor',
    colors: {primary: '#740001', secondary: '#D3A625'},
    animal: 'León',
    element: 'Fuego',
    commonRoom: 'Torre de Gryffindor',
    description: 'Valentía, coraje y determinación.',
  },
  {
    id: '2',
    name: 'Slytherin',
    founder: 'Salazar Slytherin',
    colors: {primary: '#1A472A', secondary: '#AAAAAA'},
    animal: 'Serpiente',
    element: 'Agua',
    commonRoom: 'Mazmorras de Slytherin',
    description: 'Ambición, astucia y liderazgo.',
  },
  {
    id: '3',
    name: 'Ravenclaw',
    founder: 'Rowena Ravenclaw',
    colors: {primary: '#0E3344', secondary: '#8E9BA1'},
    animal: 'Águila',
    element: 'Aire',
    commonRoom: 'Torre de Ravenclaw',
    description: 'Sabiduría, ingenio y creatividad.',
  },
  {
    id: '4',
    name: 'Hufflepuff',
    founder: 'Helga Hufflepuff',
    colors: {primary: '#ECB930', secondary: '#3D4C1F'},
    animal: 'Tejón',
    element: 'Tierra',
    commonRoom: 'Sótano de Hufflepuff',
    description: 'Justicia, lealtad y paciencia.',
  },
];

export const getHouseById = (id: string): House | undefined =>
  HOUSES.find(house => house.id === id);
