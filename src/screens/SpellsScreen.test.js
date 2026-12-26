import React from 'react';
import renderer, {act} from 'react-test-renderer';
import {Text, TextInput, TouchableOpacity} from 'react-native';
import {SpellsScreen} from './SpellsScreen';
import {useAppStore} from '../store/useAppStore';

const spells = [
  {
    id: 's1',
    name: 'Accio',
    incantation: 'Accio',
    type: '',
    effect: 'Atrae objetos.',
    light: null,
    description: 'Atrae objetos.',
  },
  {
    id: 's2',
    name: 'Lumos',
    incantation: 'Lumos',
    type: '',
    effect: 'Enciende la punta de la varita.',
    light: null,
    description: 'Enciende la punta de la varita.',
  },
];

const texts = tree =>
  tree.root.findAllByType(Text).map(node => node.props.children);

let mounted = null;

const renderScreen = async () => {
  const navigation = {navigate: jest.fn()};
  let tree;
  await act(async () => {
    tree = renderer.create(
      <SpellsScreen
        route={{key: 'k', name: 'Spells', params: undefined}}
        navigation={navigation}
      />,
    );
  });
  mounted = tree;
  return {tree, navigation};
};

beforeEach(() => {
  useAppStore.setState({spells});
});

afterEach(async () => {
  if (mounted) {
    await act(async () => mounted.unmount());
    mounted = null;
  }
});

test('lista los hechizos con etiqueta accesible y navega al detalle', async () => {
  const {tree, navigation} = await renderScreen();
  const shown = texts(tree);
  expect(shown).toEqual(expect.arrayContaining(['Accio', 'Lumos']));

  const cards = tree.root
    .findAllByType(TouchableOpacity)
    .filter(node => node.props.accessibilityRole === 'button');
  expect(cards).toHaveLength(2);
  expect(cards[0].props.accessibilityLabel).toBe('Accio. Atrae objetos.');
  expect(cards[1].props.accessibilityHint).toBe('Abre el detalle del hechizo');

  await act(async () => {
    cards[1].props.onPress();
  });
  expect(navigation.navigate).toHaveBeenCalledWith('SpellDetail', {id: 's2'});
});

test('el campo filtra por nombre sin distinguir mayúsculas', async () => {
  const {tree} = await renderScreen();
  expect(tree.root.findByType(TextInput).props.accessibilityLabel).toBe(
    'Buscar hechizo',
  );

  await act(async () => {
    tree.root.findByType(TextInput).props.onChangeText('  lum ');
  });
  const shown = texts(tree);
  expect(shown).toContain('Lumos');
  expect(shown).not.toContain('Accio');
});

test('sin coincidencias muestra el texto buscado', async () => {
  const {tree} = await renderScreen();
  await act(async () => {
    tree.root.findByType(TextInput).props.onChangeText('Avada');
  });
  expect(texts(tree)).toContain('Ningún hechizo coincide con «Avada».');
});

test('sin hechizos cargados invita a reintentar en inicio', async () => {
  useAppStore.setState({spells: []});
  const {tree} = await renderScreen();
  expect(texts(tree)).toContain(
    'No hay hechizos cargados. Vuelve al inicio y reintenta la carga.',
  );
});
