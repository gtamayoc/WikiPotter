jest.mock('@react-native-async-storage/async-storage', () => {
  let store = {};
  return {
    __esModule: true,
    default: {
      setItem: jest.fn(async (key, value) => {
        store[key] = value;
      }),
      getItem: jest.fn(async key => (key in store ? store[key] : null)),
      removeItem: jest.fn(async key => {
        delete store[key];
      }),
    },
  };
});

import AsyncStorage from '@react-native-async-storage/async-storage';
import {readCatalogCache, saveCatalogCache, clearCatalogCache} from './cache';

const character = {
  id: 'c1',
  name: 'Harry Potter',
  role: 'Estudiante de Hogwarts',
  house: 'Gryffindor',
  bloodStatus: 'Mestizo',
  species: 'Humano',
  gender: 'Masculino',
  birthDate: '31/07/1980',
  deathDate: null,
  actor: 'Daniel Radcliffe',
  image: null,
  description: '',
};
const spell = {
  id: 's1',
  name: 'Accio',
  incantation: 'Accio',
  type: '',
  effect: 'Atrae objetos.',
  light: null,
  description: 'Atrae objetos.',
};

beforeEach(async () => {
  await clearCatalogCache();
  jest.clearAllMocks();
});

test('guarda y recupera el catálogo', async () => {
  await saveCatalogCache([character], [spell]);
  const cached = await readCatalogCache();
  expect(cached).not.toBeNull();
  expect(cached.characters).toEqual([character]);
  expect(cached.spells).toEqual([spell]);
  expect(typeof cached.savedAt).toBe('number');
});

test('sin caché devuelve null', async () => {
  expect(await readCatalogCache()).toBeNull();
});

test('un JSON corrupto o con forma inválida devuelve null', async () => {
  await AsyncStorage.setItem('wikipotter:cache:v1', '{roto');
  expect(await readCatalogCache()).toBeNull();
  await AsyncStorage.setItem('wikipotter:cache:v1', JSON.stringify({characters: 'x'}));
  expect(await readCatalogCache()).toBeNull();
});

test('un fallo de AsyncStorage al escribir no lanza', async () => {
  AsyncStorage.setItem.mockRejectedValueOnce(new Error('disco lleno'));
  await expect(saveCatalogCache([character], [spell])).resolves.toBeUndefined();
});
