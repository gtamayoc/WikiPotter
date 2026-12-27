# Tipos del dominio

## Overview
Define las interfaces compartidas por toda la app: personajes, casas y hechizos ya normalizados al español, y el mapa de rutas del stack de navegación.

## Interface
- `Character` (`[index.ts:Character]`): ficha normalizada con `id`, `name`, `role`, `house: string | null`, `bloodStatus: string | null`, `species`, `gender`, `birthDate: string | null`, `deathDate: string | null`, `actor: string | null`, `image: string | null`, `description`.
- `House` (`[index.ts:House]`): `id`, `name`, `founder`, `colors: {primary, secondary}`, `animal`, `element`, `commonRoom`, `description`.
- `Spell` (`[index.ts:Spell]`): `id`, `name`, `incantation`, `type`, `effect`, `light: string | null`, `description`.
- `RootStackParamList` (`[index.ts:RootStackParamList]`): rutas `Home` y `Spells` sin parámetros; `CharacterDetail`, `HouseDetail` y `SpellDetail` con `{id: string}`; `Search` sin parámetros.

## Invariants
- Los `id` son cadenas; las pantallas los usan para buscar en el store y como `keyExtractor`.
- `deathDate` puede ser `null` (hp-api no trae fecha de muerte; `mapCharacter` lo deja `null`).
- Los nombres de ruta de `RootStackParamList` deben coincidir con los registrados en `AppNavigator` (`[../navigation/AppNavigator.tsx:Stack.Navigator]`).

## Side Effects
- None (solo tipos TypeScript).

## Verification
- Run: `npm test -- --runInBand`
