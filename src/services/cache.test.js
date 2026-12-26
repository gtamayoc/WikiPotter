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
      getAllKeys: jest.fn(async () => Object.keys(store)),
      multiRemove: jest.fn(async keys => {
        keys.forEach(key => {
          delete store[key];
        });
      }),
      __reset: () => {
        store = {};
      },
    },
  };
});

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CACHE_KEY,
  CACHE_TTL_MS,
  CACHE_VERSION,
  readCatalogCache,
  saveCatalogCache,
  clearCatalogCache,
} from './cache';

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

const rawWith = overrides =>
  JSON.stringify({
    version: CACHE_VERSION,
    characters: [character],
    spells: [spell],
    savedAt: Date.now(),
    ...overrides,
  });

beforeEach(async () => {
  await clearCatalogCache();
  AsyncStorage.__reset();
  jest.clearAllMocks();
});

test('guarda y recupera el catálogo con versión y fecha', async () => {
  await saveCatalogCache([character], [spell]);
  const cached = await readCatalogCache();
  expect(cached).not.toBeNull();
  expect(cached.version).toBe(CACHE_VERSION);
  expect(cached.characters).toEqual([character]);
  expect(cached.spells).toEqual([spell]);
  expect(typeof cached.savedAt).toBe('number');
});

test('sin caché devuelve null', async () => {
  expect(await readCatalogCache()).toBeNull();
});

test('un JSON corrupto o con forma inválida devuelve null y limpia la clave', async () => {
  await AsyncStorage.setItem(CACHE_KEY, '{roto');
  expect(await readCatalogCache()).toBeNull();
  await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({characters: 'x'}));
  expect(await readCatalogCache()).toBeNull();
  expect(await AsyncStorage.getItem(CACHE_KEY)).toBeNull();
});

test('una caché de versión anterior se descarta', async () => {
  await AsyncStorage.setItem(CACHE_KEY, rawWith({version: CACHE_VERSION - 1}));
  expect(await readCatalogCache()).toBeNull();
  expect(await AsyncStorage.getItem(CACHE_KEY)).toBeNull();
});

test('limpia claves de caché de versiones antiguas al leer y al guardar', async () => {
  await AsyncStorage.setItem('wikipotter:cache:v1', rawWith({}));
  await AsyncStorage.setItem('otra:clave', 'se conserva');
  await readCatalogCache();
  expect(await AsyncStorage.getItem('wikipotter:cache:v1')).toBeNull();
  expect(await AsyncStorage.getItem('otra:clave')).toBe('se conserva');

  await AsyncStorage.setItem('wikipotter:cache:v1', rawWith({}));
  await saveCatalogCache([character], [spell]);
  expect(await AsyncStorage.getItem('wikipotter:cache:v1')).toBeNull();
  expect(await AsyncStorage.getItem(CACHE_KEY)).not.toBeNull();
});

test('una caché caducada por TTL se descarta', async () => {
  const savedAt = Date.now();
  await AsyncStorage.setItem(CACHE_KEY, rawWith({savedAt}));
  expect(await readCatalogCache(savedAt + CACHE_TTL_MS - 1)).not.toBeNull();
  expect(await readCatalogCache(savedAt + CACHE_TTL_MS + 1)).toBeNull();
  expect(await AsyncStorage.getItem(CACHE_KEY)).toBeNull();
});

test('un fallo de AsyncStorage al escribir no lanza', async () => {
  AsyncStorage.setItem.mockRejectedValueOnce(new Error('disco lleno'));
  await expect(saveCatalogCache([character], [spell])).resolves.toBeUndefined();
});
