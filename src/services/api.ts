import axios, {AxiosInstance} from 'axios';
import type {Character, House, Spell} from '../types';

const API_BASE_URL = __DEV__ ? 'http://10.0.2.2:3000' : 'https://api.wikipotter.example.com';

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {'Content-Type': 'application/json'},
});

export const getCharacters = async (): Promise<Character[]> => {
  const {data} = await api.get<Character[]>('/characters');
  return data;
};

export const getHouses = async (): Promise<House[]> => {
  const {data} = await api.get<House[]>('/houses');
  return data;
};

export const getSpells = async (): Promise<Spell[]> => {
  const {data} = await api.get<Spell[]>('/spells');
  return data;
};

export const getCharacterById = async (id: string): Promise<Character> => {
  const {data} = await api.get<Character>(`/characters/${id}`);
  return data;
};

export const getHouseById = async (id: string): Promise<House> => {
  const {data} = await api.get<House>(`/houses/${id}`);
  return data;
};

export const getSpellById = async (id: string): Promise<Spell> => {
  const {data} = await api.get<Spell>(`/spells/${id}`);
  return data;
};
