# WikiPotter — mapa del repositorio

App Android tipo wiki de Harry Potter. React Native 0.73.6 (CLI, sin Expo) + TypeScript estricto.
Datos en vivo desde la API pública hp-api (`https://hp-api.onrender.com/api`).

## Comandos

```bash
npm install --legacy-peer-deps          # instalar dependencias
node_modules/.bin/tsc --noEmit          # verificación de tipos
npm test -- --runInBand                 # Jest (store, normalización de la API)
npm start                               # Metro (solo desarrollo con servidor)

# APK de prueba offline (incluye bundle JS embebido, firma debug, arm64-v8a)
cd android && ANDROID_HOME="$LOCALAPPDATA/Android/Sdk" ./gradlew -PreactNativeArchitectures=arm64-v8a :app:assembleRelease
# Si Gradle falla por certificados Maven en Windows:
#   añadir -Djavax.net.ssl.trustStoreType=Windows-ROOT -Djavax.net.ssl.trustStore=NONE

adb install -r android/app/build/outputs/apk/release/app-release.apk
```

Salida: `android/app/build/outputs/apk/release/app-release.apk` (~23 MB).

## Estructura

| Ruta | Responsabilidad |
|---|---|
| `index.js` | Entrada; importa `react-native-gesture-handler` y registra la app |
| `App.tsx` | Envuelve `AppNavigator` en `SafeAreaProvider` (insets bajo edge-to-edge) |
| `src/navigation/AppNavigator.tsx` | Stack: `Home` y `CharacterDetail` sin cabecera; `Search`, `HouseDetail`, `Spells`, `SpellDetail` con cabecera y botón atrás |
| `src/screens/HomeScreen.tsx` | Muestra la cach� al instante, refresca desde la API en segundo plano, guarda el resultado y ofrece Reintentar; accesos a Buscar y Hechizos |
| `src/screens/SearchScreen.tsx` | Búsqueda de personajes por nombre sobre el store |
| `src/screens/CharacterDetailScreen.tsx` | Ficha del personaje desde el store; botón Cerrar vuelve atrás |
| `src/screens/HouseDetailScreen.tsx` | Banner de la casa, fundador, animal, elemento, sala común, colores y miembros reales |
| `src/screens/SpellsScreen.tsx` | Lista de hechizos con filtro por nombre |
| `src/screens/SpellDetailScreen.tsx` | Detalle de hechizo (conjuro, efecto, descripción) |
| `src/screens/index.ts` | Barril que reexporta las pantallas |
| `src/components/CharacterCard.tsx` | Tarjeta de personaje con imagen remota y fallback a inicial |
| `src/store/useAppStore.ts` | Zustand: personajes, casas, hechizos, búsqueda |
| `src/store/useAppStore.test.js` | Pruebas del store y del catálogo de casas |
| `src/services/api.ts` | Cliente Axios contra hp-api y mapeadores `mapCharacter` / `mapSpell` |
| `src/data/spellTranslations.ts` | Traducciones al espa�ol de las 77 descripciones de hechizos de hp-api, indexadas por nombre en min�sculas |
| `src/services/api.test.js` | Pruebas de normalización de hp-api |
| `src/data/houses.ts` | Catálogo local de las 4 casas (hp-api devuelve 404 en `/houses`) |
| `src/types/index.ts` | Tipos e interfaz `RootStackParamList` |
| `android/` | Proyecto Gradle; `app/build.gradle` genera el bundle JS en `assembleRelease` |

## Estado actual (26-12-2026)

- Datos reales de hp-api: `/characters` (437) y `/spells` (77). Las casas son catálogo local.
- Campos traducidos al español: casa de sangre, especie, género, rol, fechas `dd/mm/aaaa` y descripción con patronus/varita/ojos/cabello.
- Verificado en Samsung SM-A217M (Android 16): listado, búsqueda de personajes, ficha, casa con miembros, lista de hechizos con filtro y detalle de hechizo.
- Descripciones de hechizos traducidas al espa�ol (77/77 del cat�logo actual de hp-api).
- Cach� offline: al abrir sin red muestra la �ltima descarga (con aviso) y se refresca al recuperar conexi�n con Reintentar o al reiniciar.
- TypeScript sin errores; Jest 11/11.

## Trampas conocidas

- `react-native-screens` está fijado en `3.29.0`: versiones 3.37+ no compilan contra RN 0.73.
- `android/build.gradle` sustituye `com.facebook.react:react-native` por `react-android:0.73.6` y fuerza `jvmTarget = 1.8`.
- targetSdk 35 fuerza edge-to-edge: usar `SafeAreaView` de `react-native-safe-area-context` en pantallas sin cabecera.
- hp-api es un servicio público gratuito (onrender): puede tardar en despertar; timeout de Axios a 30 s.
- hp-api no trae `type` ni `light` de hechizos ni fecha de muerte; esos campos quedan vacíos/ocultos. Las descripciones de hechizos vienen en inglés.
- La cach� guarda `characters` y `spells` ya normalizados; las casas siguen siendo cat�logo local. No hay TTL: se muestra la cach� y se intenta refrescar siempre.
- La firma usa el keystore de debug; no sirve para publicar en Google Play.

## Próxima iteración

1. Caché/offline de la respuesta de hp-api (AsyncStorage) y refresco en segundo plano.
2. Imagen en `CharacterDetailScreen` (la tarjeta ya usa `Image` con fallback a inicial) y pulir estados vacíos.
3. Traducir las descripciones de hechizos o mostrarlas como texto original aparte.
4. Icono definitivo, firma de producción y pruebas de componentes con React Test Renderer.
