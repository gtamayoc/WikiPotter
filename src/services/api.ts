import axios, {AxiosInstance} from 'axios';
import type {Character, House, Spell} from '../types';
import {HOUSES} from '../data/houses';
import {translateSpellDescription} from '../data/spellTranslations';

/** API pública hp-api (https://hp-api.onrender.com). */
export const API_BASE_URL = 'https://hp-api.onrender.com/api';

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {'Content-Type': 'application/json'},
});

export interface RawCharacter {
  id: string;
  name: string;
  species?: string;
  gender?: string;
  house?: string;
  dateOfBirth?: string;
  wizard?: boolean;
  ancestry?: string;
  eyeColour?: string;
  hairColour?: string;
  wand?: {wood?: string; core?: string; length?: number | null};
  patronus?: string;
  hogwartsStudent?: boolean;
  hogwartsStaff?: boolean;
  actor?: string;
  alive?: boolean;
  image?: string;
}

export interface RawSpell {
  id: string;
  name: string;
  description?: string;
}

const BLOOD_STATUS: Record<string, string> = {
  'pure-blood': 'Sangre pura',
  'half-blood': 'Mestizo',
  muggleborn: 'Nacido de muggles',
  muggle: 'Muggle',
  squib: 'Squib',
};

const SPECIES: Record<string, string> = {
  human: 'Humano',
  'half-giant': 'Medio gigante',
  werewolf: 'Hombre lobo',
  ghost: 'Fantasma',
  'house-elf': 'Elfo doméstico',
  giant: 'Gigante',
  vampire: 'Vampiro',
  goblin: 'Duende',
  centaur: 'Centauro',
  poltergeist: 'Poltergeist',
  'quarter-veela': 'Cuarto veela',
};

const translate = (map: Record<string, string>, value?: string): string | null => {
  const key = value?.trim().toLowerCase();
  if (!key) return null;
  return map[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
};

const roleOf = (raw: RawCharacter): string => {
  if (raw.hogwartsStaff) return 'Profesor de Hogwarts';
  if (raw.hogwartsStudent) return 'Estudiante de Hogwarts';
  return raw.wizard === false ? 'Muggle' : 'Mago';
};

const descriptionOf = (raw: RawCharacter): string => {
  const parts: string[] = [];
  if (raw.patronus) parts.push(`Patronus: ${raw.patronus}`);
  const wand = [raw.wand?.wood, raw.wand?.core, raw.wand?.length ? `${raw.wand.length}″` : null]
    .filter(Boolean)
    .join(', ');
  if (wand) parts.push(`Varita: ${wand}`);
  if (raw.eyeColour) parts.push(`Ojos: ${raw.eyeColour}`);
  if (raw.hairColour) parts.push(`Cabello: ${raw.hairColour}`);
  return parts.join('. ');
};

export const mapCharacter = (raw: RawCharacter): Character => ({
  id: raw.id,
  name: raw.name,
  role: roleOf(raw),
  house: raw.house?.trim() || null,
  bloodStatus: translate(BLOOD_STATUS, raw.ancestry),
  species: translate(SPECIES, raw.species) ?? 'Desconocida',
  gender: translate({male: 'Masculino', female: 'Femenino'}, raw.gender) ?? 'Desconocido',
  birthDate: raw.dateOfBirth ? raw.dateOfBirth.replace(/-/g, '/') : null,
  deathDate: null,
  actor: raw.actor || null,
  image: raw.image || null,
  description: descriptionOf(raw),
});

export const mapSpell = (raw: RawSpell): Spell => {
  const description = translateSpellDescription(raw.name, raw.description);
  return {
    id: raw.id,
    name: raw.name,
    incantation: raw.name,
    type: '',
    effect: description,
    light: null,
    description,
  };
};

export const getCharacters = async (): Promise<Character[]> => {
  const {data} = await api.get<RawCharacter[]>('/characters');
  return data.map(mapCharacter);
};

/** Las casas son un catálogo local porque hp-api no ofrece endpoint de casas. */
export const getHouses = async (): Promise<House[]> => HOUSES;

export const getSpells = async (): Promise<Spell[]> => {
  const {data} = await api.get<RawSpell[]>('/spells');
  return data.map(mapSpell);
};

export const getHouseById = async (id: string): Promise<House> => {
  const house = HOUSES.find(item => item.id === id);
  if (!house) throw new Error('Casa no encontrada');
  return house;
};

export const getSpellById = async (id: string): Promise<Spell> => {
  const spell = (await getSpells()).find(item => item.id === id);
  if (!spell) throw new Error('Hechizo no encontrado');
  return spell;
};
