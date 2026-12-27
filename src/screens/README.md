# Pantallas

## Overview
Pantallas del stack de navegación: inicio con carga de API/caché y banner, búsqueda de personajes, ficha de personaje, detalle de casa, lista de hechizos con filtro y detalle de hechizo.

## Interface
- `index.ts` (`[index.ts]`): barril que reexporta `CharacterDetailScreen`, `HomeScreen`, `HouseDetailScreen`, `SearchScreen`, `SpellDetailScreen` y `SpellsScreen`.
- `HomeScreen` (`[HomeScreen.tsx:HomeScreen]`): recibe `navigation` de `StackScreenProps<RootStackParamList, 'Home'>`. Expone `loadData` interno (`[HomeScreen.tsx:loadData]`) para carga y reintento.
- `CharacterDetailScreen` (`[CharacterDetailScreen.tsx:CharacterDetailScreen]`): ruta `CharacterDetail` con `{id}`; muestra foto/inicial, rol, casa, sangre, especie, género, nacimiento y descripción, y botón «Cerrar» que hace `navigation.goBack()`.
- `SearchScreen` (`[SearchScreen.tsx:SearchScreen]`): ruta `Search`; filtra `characters` del store por nombre (`trim().toLowerCase().includes`), botón «Borrar búsqueda» solo si hay texto y mensajes vacíos distintos (sin personajes cargados / sin coincidencias para «X»).
- `HouseDetailScreen` (`[HouseDetailScreen.tsx:HouseDetailScreen]`): ruta `HouseDetail` con `{id}`; banner, fundador, animal, elemento, sala común, colores y lista de miembros (`character.house.toLowerCase() === house.name.toLowerCase()`); busca la casa en el store y cae a `HOUSES` local.
- `SpellsScreen` (`[SpellsScreen.tsx:SpellsScreen]`): ruta `Spells`; filtra `spells` por nombre y navega a `SpellDetail`.
- `SpellDetailScreen` (`[SpellDetailScreen.tsx:SpellDetailScreen]`): ruta `SpellDetail` con `{id}`; muestra conjuro, tipo, efecto, luz y descripción solo si el campo es truthy.

## Invariants
- `HomeScreen` solo lee la caché si `characters` está vacío; tras pintar caché refresca siempre desde la API en segundo plano y guarda el resultado con `saveCatalogCache`.
- `HomeScreen` evita cargas simultáneas con `loadingRef`; en error guarda el mensaje «Sin conexión: mostrando datos guardados.» si ya hay personajes o «No se pudieron cargar los datos. Revisa tu conexión.» si no.
- `HomeScreen` se suscribe a NetInfo: perder conexión fija el aviso; recuperarla tras haber estado offline lanza `loadData()` una vez y desuscribe al desmontar.
- `HomeScreen` muestra `<AdBanner />` una sola vez al pie del estado normal (fuera de la `FlatList`), nunca en las vistas de carga o error.
- `SearchScreen` mantiene la consulta local y sincroniza `searchQuery` del store; `SpellsScreen` usa consulta local.
- Entidades inexistentes muestran «Personaje no encontrado», «Casa no encontrada.» o «Hechizo no encontrado.».
- Todas las pantallas usan `SafeAreaView` de `react-native-safe-area-context` en las que no tienen cabecera (`Home`, `CharacterDetail`) y `SafeAreaView` de React Native en el resto; botones con `accessibilityRole="button"` y etiqueta, y títulos con `accessibilityRole="header"`.

## Side Effects
- Red: `HomeScreen` llama a `getCharacters()`, `getHouses()` y `getSpells()` de `services/api`.
- Almacenamiento: `HomeScreen` lee y escribe la caché con `readCatalogCache` / `saveCatalogCache`.
- Estado global: `HomeScreen` usa `setCharacters`, `setHouses`, `setSpells`, `setLoading`, `setError`; `SearchScreen` usa `setSearchQuery`.
- Suscripción a NetInfo en `HomeScreen` (baja al desmontar).
- Navegación: `navigation.navigate` a `Search`, `Spells`, `HouseDetail`, `CharacterDetail`, `SpellDetail`; `goBack` en `CharacterDetail`.
- Anuncios: `HomeScreen` monta `AdBanner`, que inicializa AdMob y solicita el banner.

## Verification
- Run: `npm test -- --runInBand`
