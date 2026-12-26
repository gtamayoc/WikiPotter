jest.mock('react-native-safe-area-context', () => {
  const {View} = require('react-native');
  return {SafeAreaView: View};
});

import React from 'react';
import renderer, {act} from 'react-test-renderer';
import {Image, Text, TouchableOpacity} from 'react-native';
import {CharacterDetailScreen} from './CharacterDetailScreen';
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
  image: 'https://example.com/harry.png',
  description: 'Patronus: Ciervo.',
};

const texts = tree =>
  tree.root.findAllByType(Text).map(node => node.props.children);

let mounted = null;

const renderScreen = async (id, navigation = {goBack: jest.fn()}) => {
  let tree;
  await act(async () => {
    tree = renderer.create(
      <CharacterDetailScreen
        route={{key: 'k', name: 'CharacterDetail', params: {id}}}
        navigation={navigation}
      />,
    );
  });
  mounted = tree;
  return tree;
};

beforeEach(() => {
  useAppStore.setState({characters: [character], searchQuery: ''});
});

afterEach(async () => {
  if (mounted) {
    await act(async () => mounted.unmount());
    mounted = null;
  }
});

test('muestra la foto con etiqueta accesible y los datos', async () => {
  const tree = await renderScreen('c1');
  const images = tree.root.findAllByType(Image);
  expect(images).toHaveLength(1);
  expect(images[0].props.accessibilityLabel).toBe('Foto de Harry Potter');
  expect(texts(tree)).toEqual(
    expect.arrayContaining([
      'Harry Potter',
      'Estudiante de Hogwarts',
      'Gryffindor',
      'Mestizo',
      'Humano',
      'Masculino',
      '31/07/1980',
      'Patronus: Ciervo.',
    ]),
  );
});

test('si la foto falla muestra la inicial', async () => {
  const tree = await renderScreen('c1');
  await act(async () => {
    tree.root.findByType(Image).props.onError();
  });
  expect(tree.root.findAllByType(Image)).toHaveLength(0);
  expect(texts(tree)).toContain('H');
});

test('sin foto muestra la inicial y oculta la descripción vacía', async () => {
  useAppStore.setState({characters: [{...character, image: null, description: ''}]});
  const tree = await renderScreen('c1');
  expect(tree.root.findAllByType(Image)).toHaveLength(0);
  expect(texts(tree)).toContain('H');
  expect(texts(tree)).not.toContain('Descripción');
});

test('personaje inexistente muestra aviso', async () => {
  const tree = await renderScreen('no-existe');
  expect(texts(tree)).toEqual(['Personaje no encontrado']);
});

test('Cerrar llama a goBack', async () => {
  const navigation = {goBack: jest.fn()};
  const tree = await renderScreen('c1', navigation);
  await act(async () => {
    tree.root.findByType(TouchableOpacity).props.onPress();
  });
  expect(navigation.goBack).toHaveBeenCalledTimes(1);
});
