import {useAppStore} from './useAppStore';
import {HOUSES} from '../data/houses';

const sample = (id, name, house) => ({
  id,
  name,
  role: 'Estudiante de Hogwarts',
  house,
  bloodStatus: null,
  species: 'Humano',
  gender: 'Masculino',
  birthDate: null,
  deathDate: null,
  actor: null,
  image: null,
  description: '',
});

test('cada ficha se recupera por su identificador', () => {
  const store = useAppStore.getState();
  store.setCharacters([sample('a', 'Harry Potter', 'Gryffindor')]);
  expect(store.getCharacterById('a')?.name).toBe('Harry Potter');
  expect(store.getCharacterById('inexistente')).toBeUndefined();
});

test('las casas locales tienen los cuatro nombres esperados', () => {
  expect(HOUSES.map(h => h.name)).toEqual([
    'Gryffindor',
    'Slytherin',
    'Ravenclaw',
    'Hufflepuff',
  ]);
});
