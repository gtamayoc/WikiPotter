import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Character, Spell} from '../types';

/** Versión del formato guardado; cámbiala si cambian los tipos. */
const CACHE_KEY = 'wikipotter:cache:v1';

export interface CachedCatalog {
  characters: Character[];
  spells: Spell[];
  savedAt: number;
}

export const saveCatalogCache = async (
  characters: Character[],
  spells: Spell[],
): Promise<void> => {
  const payload: CachedCatalog = {characters, spells, savedAt: Date.now()};
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // La caché es una optimización: un fallo al escribir no debe romper la app.
  }
};

export const readCatalogCache = async (): Promise<CachedCatalog | null> => {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedCatalog>;
    if (!Array.isArray(parsed.characters) || !Array.isArray(parsed.spells)) {
      return null;
    }
    return {
      characters: parsed.characters as Character[],
      spells: parsed.spells as Spell[],
      savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : 0,
    };
  } catch {
    return null;
  }
};

export const clearCatalogCache = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(CACHE_KEY);
  } catch {
    // ignorar
  }
};
