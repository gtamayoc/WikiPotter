# src

## Overview
Código fuente TypeScript/React Native de WikiPotter, agrupado por capas: tipos y configuración, datos locales, servicios (API, caché y anuncios), estado global, componentes, navegación y pantallas. Las carpetas `assets/`, `backend/`, `constants/`, `frontend/` y `utils/` están vacías (sin código ni contrato).

## Subdirectories & Boundaries
- [components](./components/README.md): `CharacterCard` y `AdBanner`, componentes de UI reutilizables.
- [config](./config/README.md): `BANNER_AD_UNIT_ID` y `getBannerAdUnitId()` para el banner de AdMob.
- [data](./data/README.md): catálogo local `HOUSES` y traducciones `SPELL_TRANSLATIONS` de hechizos.
- [navigation](./navigation/README.md): `AppNavigator`, stack de rutas tipado con `RootStackParamList`.
- [screens](./screens/README.md): las seis pantallas y el barril `index.ts`.
- [services](./services/README.md): cliente hp-api (`api.ts`), caché AsyncStorage (`cache.ts`) e inicialización de AdMob/UMP (`ads.ts`).
- [store](./store/README.md): store Zustand `useAppStore` con catálogo, flags y búsqueda.
- [types](./types/README.md): interfaces `Character`, `House`, `Spell` y `RootStackParamList`.
