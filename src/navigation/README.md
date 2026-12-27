# Navegación

## Overview
Stack de navegación principal de la app (`@react-navigation/stack`) que registra las pantallas tipadas con `RootStackParamList`.

## Interface
- `AppNavigator` (`[AppNavigator.tsx:AppNavigator]`): componente sin props que envuelve el `Stack.Navigator` en `NavigationContainer`.
- Rutas registradas: `Home` → `HomeScreen`, `CharacterDetail` → `CharacterDetailScreen`, `Search` → `SearchScreen`, `HouseDetail` → `HouseDetailScreen`, `Spells` → `SpellsScreen`, `SpellDetail` → `SpellDetailScreen`.

## Invariants
- `screenOptions` global: `headerShown: false` y `cardStyle.backgroundColor '#F5F5F5'`.
- `Home` y `CharacterDetail` no muestran cabecera; `Search` («Buscar»), `HouseDetail` («Casa»), `Spells` («Hechizos») y `SpellDetail` («Hechizo») muestran cabecera con botón atrás.
- Las rutas y parámetros deben coincidir con `RootStackParamList` de `types` (`[../types/index.ts:RootStackParamList]`); los componentes se importan del barril `screens` (`[../screens/index.ts]`).

## Side Effects
- Monta el estado de navegación (historial de rutas) y renderiza la pantalla activa; el botón atrás físico depende de `android:enableOnBackInvokedCallback="false"` en `AndroidManifest.xml`.

## Verification
- Run: `npm test -- --runInBand`
