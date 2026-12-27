# WikiPotter — Wiki de Harry Potter para Android

App tipo wiki de Harry Potter para Android, gratis y en español: consulta **437 personajes**, las **4 casas de Hogwarts** (Gryffindor, Slytherin, Ravenclaw y Hufflepuff) y **77 hechizos** con búsqueda instantánea y **modo sin conexión**.

- Página oficial: https://gtamayoc.github.io/WikiPotter/
- Política de privacidad: https://gtamayoc.github.io/WikiPotter/privacidad.html
- Google Play: próximamente

## Características

- **Personajes**: casa, especie, varita, patronus, fecha de nacimiento (dd/mm/aaaa), actor y foto.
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
  screens/      Pantallas de la app
  navigation/   Navegación (stacks)
  services/     Servicios de API, caché y HTTP
  store/        Estado global (Zustand)
  data/         Catálogo de casas y traducciones de hechizos
  utils/        Utilidades
  assets/       Imágenes y fuentes
  constants/    Constantes
  types/        Tipos TypeScript
docs/           Landing y política de privacidad (GitHub Pages)
android/        Proyecto Gradle
```

## Documentación

- `CLAUDE.md` — mapa del repositorio, estado actual y trampas conocidas.
- `docs/` — landing pública y política de privacidad para GitHub Pages (con `robots.txt`, `sitemap.xml` y datos estructurados JSON-LD).

## Aviso legal

Proyecto no oficial hecho por fans con fines informativos y educativos. Harry Potter y sus personajes son propiedad de J. K. Rowling y Warner Bros. Entertainment; esta app no está afiliada ni patrocinada por ellos.
