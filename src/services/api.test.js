import {mapCharacter, mapSpell, getHouseById} from './api';

test('mapCharacter traduce y normaliza un personaje de hp-api', () => {
  const character = mapCharacter({
    id: 'abc',
    name: 'Harry Potter',
    species: 'human',
    gender: 'male',
    house: 'Gryffindor',
    dateOfBirth: '31-07-1980',
    ancestry: 'half-blood',
    patronus: 'stag',
    wand: {wood: 'holly', core: 'phoenix tail feather', length: 11},
    hogwartsStudent: true,
    actor: 'Daniel Radcliffe',
    image: 'https://ik.imagekit.io/hpapi/harry.jpg',
  });

  expect(character).toMatchObject({
    id: 'abc',
    name: 'Harry Potter',
    role: 'Estudiante de Hogwarts',
    house: 'Gryffindor',
    bloodStatus: 'Mestizo',
    species: 'Humano',
    gender: 'Masculino',
    birthDate: '31/07/1980',
    actor: 'Daniel Radcliffe',
  });
  expect(character.description).toContain('Patronus: stag');
  expect(character.description).toContain('Varita: holly, phoenix tail feather, 11″');
});

test('mapCharacter tolera campos ausentes', () => {
  const character = mapCharacter({id: 'x', name: 'Desconocido'});
  expect(character.house).toBeNull();
  expect(character.bloodStatus).toBeNull();
  expect(character.birthDate).toBeNull();
  expect(character.role).toBe('Mago');
});

test('mapSpell traduce la descripción al español', () => {
  const spell = mapSpell({id: 's1', name: 'Accio', description: 'Summons objects'});
  expect(spell).toMatchObject({
    incantation: 'Accio',
    effect: 'Atrae objetos hacia el lanzador.',
    description: 'Atrae objetos hacia el lanzador.',
  });
});

test('mapSpell mantiene el texto original si el hechizo no está traducido', () => {
  const spell = mapSpell({id: 's2', name: 'Hechizo nuevo', description: 'Does something'});
  expect(spell.description).toBe('Does something');
  expect(mapSpell({id: 's3', name: 'Vacío'}).description).toBe('');
});

test('una casa desconocida lanza error', async () => {
  await expect(getHouseById('999')).rejects.toThrow('Casa no encontrada');
});
