# WikiPotter — mapa del repositorio

App Android tipo wiki de Harry Potter. React Native 0.73.6 (CLI, sin Expo) + TypeScript estricto.

## Comandos

```bash
npm install --legacy-peer-deps          # instalar dependencias
node_modules/.bin/tsc --noEmit          # verificación de tipos
npm test -- --runInBand                 # Jest (estado y datos locales)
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
| `App.tsx` | Monta `AppNavigator` |
| `src/navigation/AppNavigator.tsx` | Stack: `Home`, `CharacterDetail`, `Search` (con cabecera) |
| `src/screens/HomeScreen.tsx` | Carga personajes y casas; filtro por casa tocando la tarjeta (toggle) |
| `src/screens/SearchScreen.tsx` | Búsqueda por nombre sobre el store |
| `src/screens/CharacterDetailScreen.tsx` | Ficha del personaje; botón Cerrar vuelve atrás |
| `src/screens/index.ts` | Barril que reexporta las pantallas |
| `src/components/CharacterCard.tsx` | Tarjeta reutilizable de personaje |
| `src/store/useAppStore.ts` | Zustand: personajes, casas, hechizos, búsqueda |
| `src/store/useAppStore.test.js` | Pruebas de búsqueda por id y del filtro de casas |
| `src/services/api.ts` | Cliente Axios (`10.0.2.2:3000` en dev; dominio `example.com` en prod) |
| `src/data/mockData.ts` | Datos locales de personajes, casas y hechizos |
| `src/types/index.ts` | Tipos e interfaz `RootStackParamList` |
| `android/` | Proyecto Gradle; `app/build.gradle` genera el bundle JS en `assembleRelease` |

## Estado actual (26-12-2026)

- Verificado en Samsung SM-A217M (Android 16): compila, instala y arranca sin Metro.
- Probado en dispositivo: listado, ficha, búsqueda y filtro por casa.
- TypeScript sin errores; Jest 2/2.
- `npm start` / `npm run android` con Metro no se ha probado todavía en este entorno.

## Trampas conocidas

- `react-native-screens` está fijado en `3.29.0`: versiones 3.37+ no compilan contra RN 0.73.
- `android/build.gradle` sustituye `com.facebook.react:react-native` por `react-android:0.73.6` y fuerza `jvmTarget = 1.8`.
- El release usa datos locales (`MOCK_*`) porque la API de producción es un placeholder.
- La firma usa el keystore de debug; no sirve para publicar en Google Play.

## Próxima iteración

1. API real (o repositorio local con AsyncStorage) y estados de carga/error en búsqueda y filtros.
2. Pantallas de casa y hechizos (`HouseDetail`, `SpellDetail`) ya declaradas en `RootStackParamList`.
3. Icono definitivo, pantalla de búsqueda con cabecera propia y botón de acceso a búsqueda más visible.
4. Pruebas de componentes con React Test Renderer y flujo de release con firma de producción.
