# WikiPotter — Wiki de Harry Potter para Android

App tipo wiki de Harry Potter para Android, gratis y en español: consulta **437 personajes**, las **4 casas de Hogwarts** (Gryffindor, Slytherin, Ravenclaw y Hufflepuff) y **77 hechizos** con búsqueda instantánea y **modo sin conexión**.

- Página oficial: https://gtamayoc.github.io/WikiPotter/
- Política de privacidad: https://gtamayoc.github.io/WikiPotter/privacidad.html
- Google Play: próximamente

## Características

- **Personajes**: casa, especie, varita, patronus, fecha de nacimiento (dd/mm/aaaa) y foto.
- **Casas de Hogwarts**: fundador, animal, elemento, sala común, colores y miembros reales.
- **Hechizos**: conjuro y descripción traducidos al español, con filtro por nombre.
- **Sin conexión**: guarda la última descarga (caduca a las 24 h) y se actualiza sola al recuperar la red.
- **Sin cuentas ni analítica propia**: se mantiene con un único banner de Google AdMob al pie de la pantalla de inicio (consentimiento UMP en el EEE/Reino Unido y opción para cambiar la elección).
- Datos en vivo desde la API pública [hp-api](https://hp-api.onrender.com/) con caché local en AsyncStorage.
- Accesibilidad: etiquetas `content-desc` descriptivas, estados vacíos diferenciados y botones con área táctil adecuada.

## Stack

- React Native 0.73 (CLI, no Expo) + TypeScript estricto
- React Navigation (stack)
- Zustand (estado global)
- Axios (HTTP)
- AsyncStorage (persistencia local)
- NetInfo (detección de conectividad)
- react-native-google-mobile-ads 14.2.0 (Google AdMob + UMP; banner en la pantalla de inicio)

## Requisitos previos

- Node.js LTS
- JDK 17
- Android Studio con SDK de Android y variable `ANDROID_HOME` configurada
- Dispositivo Android o emulador

## Instalación

```bash
cd "001 - app de harry potter"
npm install --legacy-peer-deps
```

## Comandos

```bash
npm run android                         # ejecutar en dispositivo o emulador
npm test -- --runInBand                 # pruebas Jest
node_modules/.bin/tsc --noEmit          # verificación de tipos

# APK y AAB de release (ver CLAUDE.md para detalles de firma)
cd android && ./gradlew -PreactNativeArchitectures=arm64-v8a :app:assembleRelease
cd android && ./gradlew -PreactNativeArchitectures=arm64-v8a :app:bundleRelease
```

## Estructura

```
src/
  components/   Componentes reutilizables
  config/       ID del banner de AdMob
  screens/      Pantallas de la app
  navigation/   Navegación (stacks)
  services/     Servicios de API, caché y HTTP
  store/        Estado global (Zustand)
  data/         Catálogo de casas y traducciones de hechizos
  types/        Tipos TypeScript
  assets/, backend/, constants/, frontend/, utils/   Vacías (sin código)
__mocks__/      Mock manual de Jest para react-native-google-mobile-ads
docs/           Landing y política de privacidad (GitHub Pages)
android/        Proyecto Gradle
```

## Local Interface & Invariants

- `App` (`[App.tsx:App]`): export por defecto; envuelve `AppNavigator` en `SafeAreaProvider` con `initialWindowMetrics`.
- `index.js` (`[index.js]`): importa `react-native-gesture-handler` antes que nada y registra el componente raíz con el `name` de `package.json` (`"WikiPotter"`).
- `babel.config.js` (`[babel.config.js]`): preset `module:@react-native/babel-preset`.
- `metro.config.js` (`[metro.config.js]`): `getDefaultConfig(__dirname)` de `@react-native/metro-config`.
- El nombre registrado en `index.js` debe coincidir con `getMainComponentName()` de `MainActivity` (`"WikiPotter"`) (`[android/app/src/main/java/com/giutaca123/wikipotter/MainActivity.kt:MainActivity.getMainComponentName]`).
- `SafeAreaProvider` en `App` es obligatorio para los insets bajo edge-to-edge (targetSdk 36).

## Subdirectories & System Boundaries

- [src](./src/README.md) — código fuente TypeScript/React Native por capas (tipos, config, datos, servicios, store, componentes, navegación y pantallas).
- [android](./android/README.md) — proyecto Gradle: construcción de APK/AAB, firma, R8 y puntos de entrada Kotlin.
- [__mocks__](./__mocks__/README.md) — mock manual de Jest para `react-native-google-mobile-ads`.

## Global Invariants

- El paquete `com.giutaca123.wikipotter` está fijado en `android/app/build.gradle` (`namespace`/`applicationId`), el manifiesto, las fuentes Kotlin, `docs/privacidad.html` y Play; no se cambia ni se separa entre capas.
- `versionCode`/`versionName` se definen al inicio de `android/app/build.gradle`; cada subida a Play exige incrementar `versionCode`.
- `minSdkVersion` ≥ 24 y `compileSdkVersion`/`targetSdkVersion` ≥ 36 (requisitos de Play); `android:enableOnBackInvokedCallback="false"` obligatorio con React Native 0.73.
- Cambiar el formato de la caché guardada exige subir `CACHE_VERSION` en `src/services/cache.ts` (la clave pasa a `wikipotter:cache:vN` y las anteriores se borran).
- Los IDs reales de AdMob (`app.json` y `src/config/ads.ts`) deben ser del mismo publicador; cambiar `app.json` exige recompilar el APK/AAB.
- Antes de cada commit: `node_modules/.bin/tsc --noEmit` sin errores y `npm test -- --runInBand` en verde.

## Global Side Effects

- Red: `GET https://hp-api.onrender.com/api/characters` y `/spells` vía Axios (timeout 30 s) y carga de fotos remotas de personajes.
- Almacenamiento local: caché en AsyncStorage `wikipotter:cache:v2` con TTL de 24 h (`src/services/cache.ts`).
- Anuncios: SDK de Google Mobile Ads + consentimiento UMP; banner solo al pie de `HomeScreen`.
- Build: Gradle descarga dependencias y escribe APK/AAB, `mapping.txt` y símbolos nativos en `android/app/build/outputs/`.

## System Verification

- Run: `npm test -- --runInBand`
- Types: `node_modules/.bin/tsc --noEmit`
- Release Android: ver `android/README.md`.

## Documentación

- `CLAUDE.md` — mapa del repositorio, estado actual y trampas conocidas.
- `docs/` — landing pública y política de privacidad para GitHub Pages (con `robots.txt`, `sitemap.xml` y datos estructurados JSON-LD).

## Aviso legal

Proyecto no oficial hecho por fans con fines informativos y educativos. Harry Potter y sus personajes son propiedad de J. K. Rowling y Warner Bros. Entertainment; esta app no está afiliada ni patrocinada por ellos.
