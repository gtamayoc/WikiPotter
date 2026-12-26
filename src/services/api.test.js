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

test('mapSpell usa la descripción de la API como efecto', () => {
  const spell = mapSpell({id: 's1', name: 'Accio', description: 'Summons objects'});
  expect(spell).toMatchObject({
    incantation: 'Accio',
    effect: 'Summons objects',
    description: 'Summons objects',
  });
});

test('una casa desconocida lanza error', async () => {
  await expect(getHouseById('999')).rejects.toThrow('Casa no encontrada');
});
