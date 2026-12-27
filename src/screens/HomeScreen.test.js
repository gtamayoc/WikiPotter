jest.mock('react-native-safe-area-context', () => {
  const {View} = require('react-native');
  return {SafeAreaView: View};
});

const mockListeners = [];
jest.mock('@react-native-community/netinfo', () => ({
  __esModule: true,
  default: {
    addEventListener: jest.fn(callback => {
      mockListeners.push(callback);
      return () => {
        const index = mockListeners.indexOf(callback);
        if (index >= 0) mockListeners.splice(index, 1);
      };
    }),
  },
}));

jest.mock('../services/api', () => ({
  getCharacters: jest.fn(),
  getHouses: jest.fn(),
  getSpells: jest.fn(),
}));

jest.mock('../services/cache', () => ({
  readCatalogCache: jest.fn(),
  saveCatalogCache: jest.fn(),
}));

import React from 'react';
import renderer, {act} from 'react-test-renderer';
import {Text, TouchableOpacity} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {BannerAd} from 'react-native-google-mobile-ads';
import {HomeScreen} from './HomeScreen';
import {getCharacters, getHouses, getSpells} from '../services/api';
import {readCatalogCache, saveCatalogCache} from '../services/cache';
import {useAppStore} from '../store/useAppStore';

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
const house = {
  id: 'gryffindor',
  name: 'Gryffindor',
  founder: 'Godric Gryffindor',
  colors: {primary: '#740001', secondary: '#D3A625'},
  animal: 'León',
  element: 'Fuego',
  commonRoom: 'Torre de Gryffindor',
  description: 'Casa de los valientes.',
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

const texts = tree =>
  tree.root.findAllByType(Text).map(node =>
    Array.isArray(node.props.children)
      ? node.props.children.join('')
      : node.props.children,
  );

const buttonByLabel = (tree, label) =>
  tree.root
    .findAllByType(TouchableOpacity)
    .find(node => node.props.accessibilityLabel === label);

let mounted = null;

const flush = async () => {
  await act(async () => {
    await new Promise(resolve => setImmediate(resolve));
  });
};

const renderScreen = async () => {
  const navigation = {navigate: jest.fn()};
  let tree;
  await act(async () => {
    tree = renderer.create(
      <HomeScreen
        route={{key: 'k', name: 'Home', params: undefined}}
        navigation={navigation}
      />,
    );
  });
  await flush();
  mounted = tree;
  return {tree, navigation};
};

beforeEach(() => {
  mockListeners.length = 0;
  jest.clearAllMocks();
  useAppStore.setState({
    characters: [],
    houses: [],
    spells: [],
    isLoading: false,
    error: null,
    searchQuery: '',
  });
  readCatalogCache.mockResolvedValue(null);
  saveCatalogCache.mockResolvedValue(undefined);
  getCharacters.mockResolvedValue([character]);
  getHouses.mockResolvedValue([house]);
  getSpells.mockResolvedValue([spell]);
});

afterEach(async () => {
  if (mounted) {
    await act(async () => mounted.unmount());
    mounted = null;
  }
});

test('carga personajes, casas y hechizos desde la API y guarda la caché', async () => {
  const {tree} = await renderScreen();
  const shown = texts(tree);
  expect(shown).toContain('Wiki Potter');
  expect(shown).toContain('Gryffindor');
  expect(shown).toContain('Hechizos (1)');
  expect(shown).toContain('Personajes (1)');
  expect(saveCatalogCache).toHaveBeenCalledWith([character], [spell]);
  expect(buttonByLabel(tree, 'Casa Gryffindor, León')).toBeDefined();
  expect(
    buttonByLabel(tree, 'Harry Potter, Estudiante de Hogwarts, Gryffindor'),
  ).toBeDefined();
});

test('los botones Buscar y Hechizos navegan', async () => {
  const {tree, navigation} = await renderScreen();
  await act(async () => {
    buttonByLabel(tree, 'Buscar personajes').props.onPress();
    buttonByLabel(tree, 'Ver hechizos, 1 disponibles').props.onPress();
  });
  expect(navigation.navigate).toHaveBeenCalledWith('Search');
  expect(navigation.navigate).toHaveBeenCalledWith('Spells');
});

test('si la API falla muestra la caché y el aviso sin conexión', async () => {
  readCatalogCache.mockResolvedValue({
    characters: [character],
    spells: [spell],
    savedAt: Date.now(),
  });
  getCharacters.mockRejectedValue(new Error('sin red'));

  const {tree} = await renderScreen();
  const shown = texts(tree);
  expect(shown).toContain('Sin conexión: mostrando datos guardados.');
  expect(shown).toContain('Harry Potter');
  expect(shown).toContain('Personajes (1)');
  expect(buttonByLabel(tree, 'Reintentar carga de datos')).toBeDefined();
});

test('sin caché ni red muestra error y Reintentar vuelve a llamar a la API', async () => {
  getCharacters.mockRejectedValueOnce(new Error('sin red'));

  const {tree} = await renderScreen();
  expect(texts(tree)).toContain(
    'No se pudieron cargar los datos. Revisa tu conexión.',
  );

  await act(async () => {
    buttonByLabel(tree, 'Reintentar carga de datos').props.onPress();
  });
  await flush();
  expect(getCharacters).toHaveBeenCalledTimes(2);
  expect(texts(tree)).toContain('Personajes (1)');
});

test('NetInfo muestra el aviso al perder red y refresca solo al recuperarla', async () => {
  const {tree} = await renderScreen();
  expect(getCharacters).toHaveBeenCalledTimes(1);
  const listener = mockListeners[0];
  expect(listener).toBeDefined();

  await act(async () => {
    listener({isConnected: false});
  });
  expect(texts(tree)).toContain('Sin conexión: mostrando datos guardados.');
  expect(getCharacters).toHaveBeenCalledTimes(1);

  await act(async () => {
    listener({isConnected: true});
  });
  await flush();
  expect(getCharacters).toHaveBeenCalledTimes(2);
  expect(texts(tree)).not.toContain('Sin conexión: mostrando datos guardados.');
  expect(texts(tree)).toContain('Personajes (1)');
});

test('NetInfo ignora eventos de conexión si nunca se perdió la red', async () => {
  await renderScreen();
  await act(async () => {
    mockListeners[0]({isConnected: true});
  });
  expect(getCharacters).toHaveBeenCalledTimes(1);
});

test('muestra el banner de anuncios una sola vez en la pantalla de inicio', async () => {
  const {tree} = await renderScreen();
  await flush();
  expect(tree.root.findAllByType(BannerAd)).toHaveLength(1);
});

test('el banner no aparece mientras carga o si falla la carga inicial', async () => {
  getCharacters.mockRejectedValueOnce(new Error('sin red'));
  const {tree} = await renderScreen();
  await flush();
  expect(texts(tree)).toContain(
    'No se pudieron cargar los datos. Revisa tu conexión.',
  );
  expect(tree.root.findAllByType(BannerAd)).toHaveLength(0);
});

test('quita el listener de NetInfo al desmontar', async () => {
  await renderScreen();
  expect(NetInfo.addEventListener).toHaveBeenCalledTimes(1);
  await act(async () => mounted.unmount());
  mounted = null;
  expect(mockListeners).toHaveLength(0);
});
