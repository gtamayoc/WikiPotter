# Servicios

## Overview
Acceso a datos y servicios externos: cliente HTTP contra hp-api con mapeadores al español, caché offline en AsyncStorage e inicialización de AdMob con consentimiento UMP.

## Interface
### API (`api.ts`)
- `API_BASE_URL` (`[api.ts:API_BASE_URL]`): `https://hp-api.onrender.com/api`.
- `api` (`[api.ts:api]`): instancia Axios con `baseURL`, `timeout` 30000 ms y `Content-Type: application/json`.
- `RawCharacter`, `RawSpell` (`[api.ts:RawCharacter]`, `[api.ts:RawSpell]`): formas crudas de hp-api.
- `mapCharacter(raw)` (`[api.ts:mapCharacter]`): normaliza un personaje a `Character` (rol, casa, sangre y especie traducidas, fechas `dd/mm/aaaa`, `deathDate: null`, descripción con Patronus/Varita/Ojos/Cabello).
- `mapSpell(raw)` (`[api.ts:mapSpell]`): normaliza un hechizo; `incantation = name`, `type = ''`, `light = null`, `effect` y `description` = traducción con `translateSpellDescription`.
- `getCharacters()` (`[api.ts:getCharacters]`): `GET /characters` mapeado.
- `getHouses()` (`[api.ts:getHouses]`): devuelve `HOUSES` local (hp-api no tiene endpoint de casas).
- `getSpells()` (`[api.ts:getSpells]`): `GET /spells` mapeado.
- `getHouseById(id)` (`[api.ts:getHouseById]`): busca en `HOUSES`; lanza `Error('Casa no encontrada')`.
- `getSpellById(id)` (`[api.ts:getSpellById]`): descarga `getSpells()` y busca por `id`; lanza `Error('Hechizo no encontrado')`.

### Caché offline (`cache.ts`)
- `CACHE_VERSION` (`[cache.ts:CACHE_VERSION]`): `2`.
- `CACHE_KEY` (`[cache.ts:CACHE_KEY]`): `wikipotter:cache:v2` (prefijo `wikipotter:cache:`).
- `CACHE_TTL_MS` (`[cache.ts:CACHE_TTL_MS]`): 24 h en ms.
- `CachedCatalog` (`[cache.ts:CachedCatalog]`): `{version, characters, spells, savedAt}`.
- `cleanupOldCache()` (`[cache.ts:cleanupOldCache]`): borra claves con el prefijo de caché distintas de `CACHE_KEY`.
- `saveCatalogCache(characters, spells)` (`[cache.ts:saveCatalogCache]`): guarda el catálogo con `version` y `savedAt = Date.now()` y luego limpia claves viejas.
- `readCatalogCache(now?)` (`[cache.ts:readCatalogCache]`): devuelve `CachedCatalog` válido o `null`.
- `clearCatalogCache()` (`[cache.ts:clearCatalogCache]`): borra todas las claves `wikipotter:cache:*`.

### Anuncios (`ads.ts`)
- `initializeAds()` (`[ads.ts:initializeAds]`): promesa memoizada que ejecuta `AdsConsent.requestInfoUpdate()` → `AdsConsent.loadAndShowConsentFormIfRequired()` → `mobileAds().setRequestConfiguration({maxAdContentRating: MaxAdContentRating.PG})` → `mobileAds().initialize()`.

## Invariants
- `readCatalogCache` devuelve `null` y borra `CACHE_KEY` si el JSON es inválido, `version !== CACHE_VERSION`, `characters`/`spells` no son arrays, `savedAt` no es número o `now - savedAt > CACHE_TTL_MS`.
- `saveCatalogCache`, `cleanupOldCache`, `clearCatalogCache` y `readCatalogCache` capturan errores de almacenamiento: la caché es una optimización y nunca rompe la app.
- Al cambiar el formato guardado hay que subir `CACHE_VERSION`; la clave pasa a `vN` y las anteriores se eliminan solas.
- `initializeAds` llama al SDK una sola vez correctamente; si falla, resetea la promesa para permitir reintentar y solo avisa con `console.warn` en `__DEV__`.
- `getHouses` y `getHouseById` nunca hacen red; `getSpellById` sí llama a `/spells` en cada llamada.

## Side Effects
- Red: `GET https://hp-api.onrender.com/api/characters` y `/spells` vía Axios (timeout 30 s).
- Almacenamiento: lectura/escritura/borrado en AsyncStorage con claves `wikipotter:cache:*`.
- SDK: `initializeAds` puede mostrar el formulario de consentimiento UMP y configura/inicializa el SDK de Google Mobile Ads.

## Verification
- Run: `npm test -- --runInBand`
