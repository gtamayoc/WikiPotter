import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Character, Spell} from '../types';

/** Prefijo común de todas las claves de caché del catálogo. */
const CACHE_PREFIX = 'wikipotter:cache:';
/** Versión del formato guardado; cámbiala si cambian los tipos. */
export const CACHE_VERSION = 2;
/** Clave actual; las de versiones anteriores se limpian al leer o guardar. */
export const CACHE_KEY = `${CACHE_PREFIX}v${CACHE_VERSION}`;
/** Tiempo de vida de la caché: 24 horas. */
export const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export interface CachedCatalog {
  version: number;
  characters: Character[];
  spells: Spell[];
  savedAt: number;
}

/** Borra claves de caché de versiones anteriores del formato. */
export const cleanupOldCache = async (): Promise<void> => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const stale = (keys ?? []).filter(
      key => key.startsWith(CACHE_PREFIX) && key !== CACHE_KEY,
    );
    if (stale.length > 0) {
      await AsyncStorage.multiRemove(stale);
    }
  } catch {
    // La caché es una optimización: un fallo al limpiar no debe romper la app.
  }
};

export const saveCatalogCache = async (
  characters: Character[],
  spells: Spell[],
): Promise<void> => {
  const payload: CachedCatalog = {
    version: CACHE_VERSION,
    characters,
    spells,
    savedAt: Date.now(),
  };
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // La caché es una optimización: un fallo al escribir no debe romper la app.
  }
  await cleanupOldCache();
};

export const readCatalogCache = async (
  now: number = Date.now(),
): Promise<CachedCatalog | null> => {
  await cleanupOldCache();
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedCatalog>;
    if (
      parsed.version !== CACHE_VERSION ||
      !Array.isArray(parsed.characters) ||
      !Array.isArray(parsed.spells) ||
      typeof parsed.savedAt !== 'number'
    ) {
      await AsyncStorage.removeItem(CACHE_KEY);
      return null;
    }
    if (now - parsed.savedAt > CACHE_TTL_MS) {
      await AsyncStorage.removeItem(CACHE_KEY);
      return null;
    }
    return {
      version: CACHE_VERSION,
      characters: parsed.characters as Character[],
      spells: parsed.spells as Spell[],
      savedAt: parsed.savedAt,
    };
  } catch {
    return null;
  }
};

export const clearCatalogCache = async (): Promise<void> => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const cacheKeys = (keys ?? []).filter(key => key.startsWith(CACHE_PREFIX));
    if (cacheKeys.length > 0) {
      await AsyncStorage.multiRemove(cacheKeys);
    }
  } catch {
    // ignorar
  }
};
