# Estado global (Zustand)

## Overview
Store Zustand en memoria con el catálogo cargado (personajes, casas, hechizos), los flags de carga/error y la consulta de búsqueda.

## Interface
- `useAppStore` (`[useAppStore.ts:useAppStore]`): hook Zustand con estado y acciones:
  - Datos: `characters: Character[]`, `houses: House[]`, `spells: Spell[]` (inicialmente `[]`).
  - Flags/UI: `isLoading: boolean` (`false`), `error: string | null` (`null`), `searchQuery: string` (`''`).
  - Setters: `setCharacters`, `setHouses`, `setSpells`, `setLoading`, `setError`, `setSearchQuery`.
  - Selectores: `getCharacterById(id)`, `getHouseById(id)`, `getSpellById(id)` (búsqueda lineal por `id`; `undefined` si no existe).

## Invariants
- El estado inicial está vacío: sin personajes, casas ni hechizos, sin carga ni error.
- Los selectores `get*ById` leen el estado actual con `get()`; su resultado cambia cuando cambian `characters`/`houses`/`spells`.
- El store no persiste ni hace red: `HomeScreen` escribe sus datos (`[../screens/HomeScreen.tsx:loadData]`) y la caché offline vive en `services/cache`.

## Side Effects
- Mutación del estado global compartido en memoria al llamar a los setters; afecta a todas las pantallas suscritas.

## Verification
- Run: `npm test -- --runInBand`
