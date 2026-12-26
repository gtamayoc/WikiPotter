import React from 'react';
import renderer, {act} from 'react-test-renderer';
import {Image, Text, TouchableOpacity} from 'react-native';
import {CharacterCard} from './CharacterCard';

const baseCharacter = {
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
  description: '',
};

const texts = tree =>
  tree.root.findAllByType(Text).map(node => node.props.children);

test('muestra nombre, rol, casa y foto cuando hay imagen', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(<CharacterCard character={baseCharacter} onPress={jest.fn()} />);
  });
  expect(texts(tree)).toEqual(
    expect.arrayContaining(['Harry Potter', 'Estudiante de Hogwarts', 'Gryffindor']),
  );
  const images = tree.root.findAllByType(Image);
  expect(images).toHaveLength(1);
  expect(images[0].props.source).toEqual({uri: baseCharacter.image});
});

test('sin imagen muestra el círculo con la inicial', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(
      <CharacterCard character={{...baseCharacter, image: null}} onPress={jest.fn()} />,
    );
  });
  expect(tree.root.findAllByType(Image)).toHaveLength(0);
  expect(texts(tree)).toContain('H');
});

test('si la imagen falla cae a la inicial', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(<CharacterCard character={baseCharacter} onPress={jest.fn()} />);
  });
  await act(async () => {
    tree.root.findByType(Image).props.onError();
  });
  expect(tree.root.findAllByType(Image)).toHaveLength(0);
  expect(texts(tree)).toContain('H');
});

test('al pulsar llama a onPress con el id', async () => {
  const onPress = jest.fn();
  let tree;
  await act(async () => {
    tree = renderer.create(<CharacterCard character={baseCharacter} onPress={onPress} />);
  });
  await act(async () => {
    tree.root.findByType(TouchableOpacity).props.onPress();
  });
  expect(onPress).toHaveBeenCalledWith('c1');
});

test('expone rol y etiqueta accesible con nombre, rol y casa', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(<CharacterCard character={baseCharacter} onPress={jest.fn()} />);
  });
  const root = tree.root.findByType(TouchableOpacity);
  expect(root.props.accessibilityRole).toBe('button');
  expect(root.props.accessibilityLabel).toBe(
    'Harry Potter, Estudiante de Hogwarts, Gryffindor',
  );
  expect(tree.root.findByType(Image).props.accessibilityLabel).toBe('Foto de Harry Potter');
});

test('omite rol y casa si vienen vacíos', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(
      <CharacterCard
        character={{...baseCharacter, role: '', house: null}}
        onPress={jest.fn()}
      />,
    );
  });
  const shown = texts(tree);
  expect(shown).toContain('Harry Potter');
  expect(shown).not.toContain('Gryffindor');
  expect(shown.filter(t => t === '' || t === null)).toHaveLength(0);
});
