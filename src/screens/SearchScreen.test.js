import React from 'react';
import renderer, {act} from 'react-test-renderer';
import {Text, TextInput, TouchableOpacity} from 'react-native';
import {SearchScreen} from './SearchScreen';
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

const texts = tree =>
  tree.root.findAllByType(Text).map(node => node.props.children);
const clearButtons = tree =>
  tree.root
    .findAllByType(TouchableOpacity)
    .filter(node => node.props.accessibilityLabel === 'Borrar búsqueda');

let mounted = null;

const renderScreen = async () => {
  const navigation = {navigate: jest.fn()};
  let tree;
  await act(async () => {
    tree = renderer.create(
      <SearchScreen
        route={{key: 'k', name: 'Search', params: undefined}}
        navigation={navigation}
      />,
    );
  });
  mounted = tree;
  return {tree, navigation};
};

afterEach(async () => {
  if (mounted) {
    await act(async () => mounted.unmount());
    mounted = null;
  }
});

beforeEach(() => {
  useAppStore.setState({characters: [character], searchQuery: ''});
});

test('el campo tiene etiqueta accesible y el botón de borrar solo aparece con texto', async () => {
  const {tree} = await renderScreen();
  expect(tree.root.findByType(TextInput).props.accessibilityLabel).toBe(
    'Buscar personaje',
  );
  expect(clearButtons(tree)).toHaveLength(0);

  await act(async () => {
    tree.root.findByType(TextInput).props.onChangeText('Her');
  });
  const clear = clearButtons(tree)[0];
  expect(clear.props.accessibilityLabel).toBe('Borrar búsqueda');

  await act(async () => {
    clear.props.onPress();
  });
  expect(tree.root.findByType(TextInput).props.value).toBe('');
  expect(clearButtons(tree)).toHaveLength(0);
});

test('sin coincidencias muestra mensaje con el texto buscado', async () => {
  const {tree} = await renderScreen();
  await act(async () => {
    tree.root.findByType(TextInput).props.onChangeText('Voldemort');
  });
  expect(texts(tree)).toContain('No se encontraron personajes para «Voldemort».');
});

test('sin personajes cargados muestra mensaje para reintentar en inicio', async () => {
  useAppStore.setState({characters: []});
  const {tree} = await renderScreen();
  expect(texts(tree)).toContain(
    'No hay personajes cargados. Vuelve al inicio y reintenta la carga.',
  );
});

test('el campo de búsqueda filtra personajes', async () => {
  const {tree} = await renderScreen();
  await act(async () => {
    tree.root.findByType(TextInput).props.onChangeText('hermione');
  });
  expect(texts(tree)).not.toContain('Harry Potter');
});
