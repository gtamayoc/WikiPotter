import {useAppStore} from './useAppStore';
import {MOCK_CHARACTERS, MOCK_HOUSES} from '../data/mockData';

test('cada ficha se recupera por su identificador', () => {
  const store = useAppStore.getState();
  store.setCharacters(MOCK_CHARACTERS);
  for (const character of MOCK_CHARACTERS) {
    expect(store.getCharacterById(character.id)).toBe(character);
  }
  expect(store.getCharacterById('inexistente')).toBeUndefined();
});

test('el filtro de casas cubre a todos los personajes locales', () => {
  const houses = MOCK_HOUSES.map(house => house.name);
  for (const character of MOCK_CHARACTERS) {
    expect(houses).toContain(character.house);
  }
});
