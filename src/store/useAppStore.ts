import {create} from 'zustand';
import type {Character, House, Spell} from '../types';

interface AppState {
  characters: Character[];
  houses: House[];
  spells: Spell[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  setCharacters: (characters: Character[]) => void;
  setHouses: (houses: House[]) => void;
  setSpells: (spells: Spell[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  getCharacterById: (id: string) => Character | undefined;
  getHouseById: (id: string) => House | undefined;
  getSpellById: (id: string) => Spell | undefined;
}

export const useAppStore = create<AppState>((set, get) => ({
  characters: [],
  houses: [],
  spells: [],
  isLoading: false,
  error: null,
  searchQuery: '',

  setCharacters: (characters) => set({characters}),
  setHouses: (houses) => set({houses}),
  setSpells: (spells) => set({spells}),
  setLoading: (isLoading) => set({isLoading}),
  setError: (error) => set({error}),
  setSearchQuery: (searchQuery) => set({searchQuery}),

  getCharacterById: (id) => get().characters.find((c) => c.id === id),
  getHouseById: (id) => get().houses.find((h) => h.id === id),
  getSpellById: (id) => get().spells.find((s) => s.id === id),
}));
