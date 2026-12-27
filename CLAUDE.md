# WikiPotter — mapa del repositorio

App Android tipo wiki de Harry Potter. React Native 0.73.6 (CLI, sin Expo) + TypeScript estricto.
Datos en vivo desde la API pública hp-api (`https://hp-api.onrender.com/api`), con caché offline en AsyncStorage.

## Comandos

```bash
npm install --legacy-peer-deps          # instalar dependencias
node_modules/.bin/tsc --noEmit          # verificación de tipos
npm test -- --runInBand                 # Jest (preset react-native): store, API, caché, componentes
npm start                               # Metro (solo desarrollo con servidor)

# APK + AAB + mapping de release con nombre versionado y fecha del día (minSdk 24, targetSdk 36, R8, firma release)
cd android && ANDROID_HOME="$LOCALAPPDATA/Android/Sdk" ./gradlew -PreactNativeArchitectures=arm64-v8a :app:packageDatedRelease
# Si Gradle falla por certificados Maven en Windows:
#   añadir -Djavax.net.ssl.trustStoreType=Windows-ROOT -Djavax.net.ssl.trustStore=NONE

adb install -r "android/app/build/outputs/dist/WikiPotter-v1.1.3-2026-12-26.apk"

# Tareas individuales (conservan las rutas estándar que usa el CI)
cd android && ANDROID_HOME="$LOCALAPPDATA/Android/Sdk" ./gradlew -PreactNativeArchitectures=arm64-v8a :app:assembleRelease
cd android && ANDROID_HOME="$LOCALAPPDATA/Android/Sdk" ./gradlew -PreactNativeArchitectures=arm64-v8a :app:bundleRelease
```

Salidas de `:app:packageDatedRelease`: `android/app/build/outputs/dist/WikiPotter-v<X.Y.Z>-<aaaa-MM-dd>.apk`, `.aab` y `-mapping.txt` (no versionados). También quedan `android/app/build/outputs/apk/release/WikiPotter-v<X.Y.Z>-<aaaa-MM-dd>.apk`, `android/app/build/outputs/bundle/release/app-release.aab`, `android/app/build/outputs/mapping/release/mapping.txt` (desofuscación de R8) y `BuildConfig.BUILD_DATE` con la fecha de compilación. La versión (`versionCode`/`versionName`) se define al inicio de `android/app/build.gradle`.

## Flujo de commits

Cada proceso verificado se cierra con un commit Conventional Commits y push a `origin/master`:

1. Usa el skill `git-commit` (`.claude/skills/git-commit`, instalado desde `github/awesome-copilot@git-commit`; ver `skills-lock.json`).
2. Un commit por cambio lógico (`feat`, `fix`, `docs`, `test`, `chore`…), resumen en imperativo de ≤ 72 caracteres y cuerpo con qué cambió, por qué y cómo se verificó.
3. Ejecuta antes `node_modules/.bin/tsc --noEmit` y `npm test -- --runInBand`; si se tocó código nativo o de UI, recompila e instala en el dispositivo.
4. Termina con `git push origin master`.

## Estructura

| Ruta | Responsabilidad |
|---|---|
| `index.js` | Entrada; importa `react-native-gesture-handler` y registra la app |
| `App.tsx` | Envuelve `AppNavigator` en `SafeAreaProvider` (insets bajo edge-to-edge) |
| `src/navigation/AppNavigator.tsx` | Stack: `Home` y `CharacterDetail` sin cabecera; `Search`, `HouseDetail`, `Spells`, `SpellDetail` con cabecera y botón atrás |
| `src/screens/HomeScreen.tsx` | Muestra la caché al instante, refresca desde la API en segundo plano, guarda el resultado y ofrece Reintentar; escucha NetInfo para refrescar solo al recuperar conexión; accesos a Buscar y Hechizos |
| `src/screens/HomeScreen.test.js` | Pruebas con API, caché y NetInfo simulados: carga inicial, navegación, fallback a caché, error/Reintentar, aviso al perder red, refresco automático al recuperarla y baja del listener |
| `src/screens/SearchScreen.tsx` | Búsqueda de personajes por nombre sobre el store, con botón de borrar solo si hay texto y mensajes vacíos distintos (sin cargar, sin coincidencias) |
| `src/screens/SearchScreen.test.js` | Pruebas de búsqueda: etiquetas accesibles, botón borrar, mensajes vacíos y filtrado |
| `src/screens/CharacterDetailScreen.tsx` | Ficha del personaje con foto remota (fallback a inicial), datos y botón Cerrar |
| `src/screens/CharacterDetailScreen.test.js` | Pruebas de pantalla: foto, fallback, sin foto, personaje inexistente y Cerrar |
| `src/screens/HouseDetailScreen.tsx` | Banner de la casa, fundador, animal, elemento, sala común, colores y miembros reales |
| `src/screens/SpellsScreen.tsx` | Lista de hechizos con filtro por nombre |
| `src/screens/SpellsScreen.test.js` | Pruebas de lista, etiqueta accesible, navegación, filtro y estados vacíos |
| `src/screens/SpellDetailScreen.tsx` | Detalle de hechizo (conjuro, efecto, descripción) |
| `src/screens/index.ts` | Barril que reexporta las pantallas |
| `src/components/CharacterCard.tsx` | Tarjeta de personaje con imagen remota y fallback a inicial |
| `src/components/CharacterCard.test.js` | Pruebas de componente (react-test-renderer): foto, inicial, error de imagen y pulsación |
| `src/store/useAppStore.ts` | Zustand: personajes, casas, hechizos, búsqueda |
| `src/store/useAppStore.test.js` | Pruebas del store y del catálogo de casas |
| `src/services/api.ts` | Cliente Axios contra hp-api y mapeadores `mapCharacter` / `mapSpell` |
| `src/services/api.test.js` | Pruebas de normalización de hp-api |
| `src/services/cache.ts` | Caché offline en AsyncStorage (`wikipotter:cache:v2`): personajes y hechizos con `version` y `savedAt`, TTL de 24 h y limpieza de claves de versiones anteriores |
| `src/services/cache.test.js` | Pruebas de guardado/lectura, JSON corrupto, versión obsoleta, limpieza de claves antiguas, TTL y fallos de almacenamiento |
| `src/data/houses.ts` | Catálogo local de las 4 casas (hp-api devuelve 404 en `/houses`) |
| `src/data/spellTranslations.ts` | Traducciones al español de las 77 descripciones de hechizos de hp-api, indexadas por nombre en minúsculas |
| `src/types/index.ts` | Tipos e interfaz `RootStackParamList` |
| `android/` | Proyecto Gradle; `app/build.gradle` genera el bundle JS en `assembleRelease`, activa R8/ProGuard en release (`minifyEnabled true`, reglas en `app/proguard-rules.pro`) y firma release con `keystore.properties` si existe (si no, debug); `AndroidManifest.xml` fija `android:enableOnBackInvokedCallback="false"` por targetSdk 36; icono adaptativo en `res/mipmap-anydpi-v26` + `res/drawable/ic_launcher_foreground.xml` y PNG heredados en `res/mipmap-*` |
| `android/keystore.properties.example` | Plantilla de credenciales de firma; copiar a `android/keystore.properties` (ignorado por Git) |
| `.github/workflows/release.yml` | CI de release: al empujar un tag `v*` (o manual) instala dependencias, restaura el keystore desde secretos, compila APK + AAB, verifica firma `CN=WikiPotter`, paquete `com.giutaca123.wikipotter` y presencia del `mapping.txt` de R8, y publica APK, AAB, `*-mapping.txt` y `SHA256SUMS.txt` en GitHub Releases |
| `.claude/skills/git-commit` | Skill de commits Conventional Commits (copia portable de `.agents/skills/git-commit`) |
| `docs/` | Landing pública y política de privacidad para GitHub Pages: `index.html`, `privacidad.html`, `styles.css`, `icon.png`, `og-image.png` (1200×630), `robots.txt`, `sitemap.xml`, `.nojekyll` y `google7071a7847b4eeccc.html` (verificación de Search Console) |
| `README.md` | Presentación del proyecto con palabras clave, características, comandos y enlaces a la landing y la política de privacidad |
| `play-store/` | Ficha de tienda para Play Console: `listing.md` (nombre, descripciones, novedades, Data Safety, clasificación y checklist), `release-notes.md` (notas de versión listas para «Novedades de esta versión» / «Informa a los usuarios sobre las características de la versión», con historial), `revision-play-console.md` (registro del estado de cada mensaje de Play Console: cumplidos, informativos, pendientes y checklist por versión), `assets/` (icono 512 y gráfico destacado 1024×500) y `screenshots/` + `screenshots-2x1/` (6 capturas reales del SM-A217M, 720×1600 y recorte 720×1440) |

## Estado actual (26-12-2026)

- Datos reales de hp-api: `/characters` (437) y `/spells` (77). Las casas son catálogo local.
- Campos traducidos al español: casa de sangre, especie, género, rol, fechas `dd/mm/aaaa` y descripción con patronus/varita/ojos/cabello.
- Descripciones de hechizos traducidas al español (77/77).
- `CharacterDetailScreen` muestra la foto remota del personaje (180×220) con fallback a la inicial si no existe o falla la carga.
- Caché offline: al abrir sin red muestra la última descarga (con aviso) y se refresca automáticamente al volver la conexión (NetInfo) o con Reintentar. Caduca a las 24 h y las claves de versiones anteriores se eliminan solas.
- Icono definitivo: rayo dorado sobre círculo morado (fondo `#7B1FA2`), adaptativo para Android 8+ y PNG para versiones anteriores.
- Verificado en Samsung SM-A217M (Android 16): listado, búsqueda de personajes (coincidencias y estado vacío con «Zzz»), ficha, casa con miembros, lista de hechizos con filtro, detalle de hechizo, arranque en modo avión, aviso al perder red y refresco automático al recuperarla, icono en el lanzador y etiquetas `content-desc` en el volcado de UI.
- Prueba de la 1.1.1 en dispositivo (26-12-2026, SM-A217M `R58NB3EF3ZB`): `adb install -r` de `WikiPotter-v1.1.1-2026-12-26.apk` sobre la 1.1.0 → **Success** (misma firma de release, conserva datos); instalada `versionCode=3`, `versionName=1.1.1`, `minSdk=24`, `targetSdk=35`; `am start -W .MainActivity` → `Status: ok` (544 ms) y `topResumedActivity` correcta; captura de pantalla confirma inicio con «Wiki Potter», «Buscar», «Hechizos (77)», casas, «Personajes (437)» y tarjetas con foto (Harry, Hermione, Ron, Draco, McGonagall, Cedric).
- Prueba de la 1.1.2 en dispositivo (26-12-2026, SM-A217M `R58NB3EF3ZB`, Android 16 / SDK 36, con R8 y targetSdk 36): `adb install -r` de `WikiPotter-v1.1.2-2026-12-26.apk` sobre la 1.1.1 → **Success**; `versionCode=4`, `versionName=1.1.2`, `minSdk=24`, `targetSdk=36`; inicio ok con 437 personajes, 77 hechizos, casas y fotos; Hechizos con filtro «Lumos» → resultado «Lumos. Ilumina la varita del lanzador.» y detalle (Conjuro, Efecto, Descripción); filtro inexistente «Lumus» → estado vacío; Buscar «Harry» → resultado, ficha, «Borrar búsqueda» y vuelta; botón Atrás físico y «Cerrar» vuelven a la pantalla anterior (ya no salen al lanzador); modo avión ON → aviso «Sin conexión: mostrando datos guardados.» y OFF → refresco automático (en el primer ciclo el evento de reconexión llegó antes de que la red estuviera usable y el aviso quedó hasta pulsar Reintentar; en el segundo ciclo desapareció solo); logcat sin `FATAL EXCEPTION` ni errores de `ReactNativeJS`.
- Prueba de la 1.1.3 en dispositivo (26-12-2026, SM-A217M `R58NB3EF3ZB`): `adb install -r` de `WikiPotter-v1.1.3-2026-12-26.apk` sobre la 1.1.2 → **Success**; `versionCode=5`, `versionName=1.1.3`, `minSdk=24`, `targetSdk=36`; `am start -W .MainActivity` → `Status: ok` (712 ms); inicio con «Wiki Potter», «Buscar», «Hechizos (77)» y casas; Hechizos abre la lista (Aberto, Accio…) y el botón Atrás vuelve a Inicio; `topResumedActivity` correcta y logcat sin errores (`ReactNativeJS` solo el mensaje de arranque).
- Firma de producción: `android/wikipotter-release.keystore` (PKCS12, alias `wikipotter`, válido 10000 días) con credenciales en `android/keystore.properties`, ambos ignorados por Git. Si falta el archivo, release vuelve al keystore de debug.
- Pruebas de componentes con `react-test-renderer` 18.2.0 y preset `react-native` de Jest (config en `package.json`).
- Accesibilidad: botones con `accessibilityRole="button"` y etiqueta descriptiva (Buscar, Hechizos, casas, tarjetas, Reintentar, Borrar búsqueda, Cerrar), imágenes con «Foto de …», campos con `accessibilityLabel`, títulos con `accessibilityRole="header"`, inicial decorativa oculta al lector de pantalla y `hitSlop` en botones pequeños.
- Estados vacíos: búsqueda distingue «No hay personajes cargados…» de «No se encontraron personajes para «X»»; hechizos indica el texto buscado; casa/hechizo no encontrados centrados con barra de estado.
- Versión 1.1.3 (versionCode 5, minSdk 24 / Android 7.0+, compileSdk/targetSdk 36 / Android 16, buildTools 36.0.0, R8 full mode activo). `clean :app:packageDatedRelease` del 26-12-2026 generó en `android/app/build/outputs/dist/`: `WikiPotter-v1.1.3-2026-12-26.aab` (21 378 238 bytes, SHA-256 `8afa50c1…94d38237`), `WikiPotter-v1.1.3-2026-12-26.apk` (53 118 527 bytes, SHA-256 `5e877113…a3e1e4a0`; cambia en cada compilación por la firma APK), `WikiPotter-v1.1.3-2026-12-26-mapping.txt` (19 700 685 bytes, 194 552 líneas, SHA-256 `1f6891ab…cc151479`, igual que en 1.1.2 porque el código no cambió) y `SHA256SUMS.txt` verificado con `sha256sum -c`. Firmados por `CN=WikiPotter` (SHA-256 `7d2101fe…122c87`) y verificados con `apksigner`, `keytool -printcert -jarfile`, `aapt2 dump badging` (`minSdkVersion:'24'`, `targetSdkVersion:'36'`, `versionCode='5'`, `versionName='1.1.3'`), `aapt2 dump xmltree` (`enableOnBackInvokedCallback=false`) y `zipalign -c -P 16 -v 4` (OK). El AAB incluye `base/manifest/AndroidManifest.xml`, `base/resources.pb`, `base/assets/index.android.bundle`, `base/dex/classes.dex`, las 4 ABIs y `BUNDLE-METADATA/com.android.tools.build.obfuscation/proguard.map`. El AAB no es reproducible byte a byte (varía unos bytes entre builds); el `mapping.txt` sí.
- Tarjeta de Play «Optimización de código DEX» (prioridad Baja): el versionCode 3, subido sin R8, mostraba ofuscación 1 %, optimización `-`, reducción `-`, configuración de R8 `-` y DEX sin comprimir 12 MB, con la sugerencia «Actualiza a la versión 9.0 del AGP y usa R8». Cubierta desde la 1.1.2 (versionCode 4): `BUNDLE-METADATA/com.android.tools/r8.json` del AAB indica R8 8.11.18 con `isOptimizationsEnabled`, `isObfuscationEnabled`, `isShrinkingEnabled` y `isAccessModificationEnabled` en `true`, `isProGuardCompatibilityModeEnabled=false` (full mode), stats `noObfuscationPercentage=33.8`, `noOptimizationPercentage=35.25`, `noShrinkingPercentage=34.94` (≈65–66 % optimizado/ofuscado/reducido) y un único `classes.dex` de 2 927 544 bytes (~2,9 MB frente a 12 MB). Las métricas se recalculan cuando se sube la 1.1.3 a Play.
- Notas de versión y revisión de Play Console: Play pide «Novedades de esta versión» («Informa a los usuarios sobre las características de la versión») en cada versión; el texto de la 1.1.3 (375 caracteres) está en `play-store/release-notes.md` y `play-store/listing.md` §4. Play también confirmó que el AAB lleva el `mapping.txt` de ReTrace (mensaje informativo, no error). El estado de cada mensaje de Play (cumplido, informativo, no bloqueante, pendiente) está en `play-store/revision-play-console.md`.
- TypeScript sin errores; Jest 40/40 (8 suites).
- SEO/publicación web (26-12-2026): el repo es **público** y GitHub Pages sirve solo `docs/` desde la rama `master` en https://gtamayoc.github.io/WikiPotter/ (todas las páginas, `robots.txt`, `sitemap.xml`, `og-image.png` responden 200).
- Landing optimizada con la skill `seo` (addyosmani/web-quality-skills): `title`, `meta description`, Open Graph + Twitter `summary_large_image`, JSON-LD `MobileApplication` + `WebSite`, canónica y `lang="es"`. Las URLs canónicas, OG y sitemap apuntan a `https://gtamayoc.github.io/WikiPotter/`.
- Búsqueda en Google: propiedad de prefijo de URL verificada en Search Console (meta `google-site-verification` en `docs/index.html` y archivo `docs/google7071a7847b4eeccc.html`); `sitemap.xml` enviado y en estado «Correcto».
- `docs/privacidad.html` es la URL de política de privacidad para Play Console: https://gtamayoc.github.io/WikiPotter/privacidad.html
- Paquete de la app: `com.giutaca123.wikipotter` (namespace, applicationId, `AndroidManifest`, `MainActivity.kt`/`MainApplication.kt` en `android/app/src/main/java/com/giutaca123/wikipotter/` y `docs/privacidad.html`). APK y AAB 1.1.3 recompilados, firmados con `CN=WikiPotter` (SHA-256 `7d2101fe…122c87`) y verificados con `apksigner`, `keytool` y `aapt2`.
- GitHub Actions: `.github/workflows/release.yml` publica APK, AAB, `WikiPotter-v<X.Y.Z>-<aaaa-MM-dd>-mapping.txt` y `SHA256SUMS.txt` en GitHub Releases con tags `v*` o ejecución manual. Los secretos (`ANDROID_KEYSTORE_BASE64`, `ANDROID_STORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) viven solo en GitHub Secrets; el workflow aborta si falta alguno, si falta el `mapping.txt` o si la firma no es `CN=WikiPotter`.
- Release `v1.1.1` publicado el 26-12-2026 (tag `v1.1.1` sobre `e3a1f01`, workflow manual): adjuntos `app-release.aab` (SHA-256 `2de65c1c…f9067ca5`, idéntico al AAB local), `WikiPotter-v1.1.1-2026-12-26.apk` (SHA-256 `d687e42a…5fdd869e`, mismo tamaño que el local pero distinto hash por la firma APK) y `SHA256SUMS.txt`. Las versiones 1.1.2 y 1.1.3 todavía no tienen tag ni release en GitHub (decisión del 26-12-2026 para no disparar el workflow en cada ajuste): solo está la 1.1.3 en local, en `dist/`, con `SHA256SUMS.txt`.

## Trampas conocidas

- Google Play exige `minSdkVersion` ≥ 24 (Android 7.0) para la protección automática: el AAB 1.1.0 (minSdk 21) fue rechazado por eso. `android/build.gradle` usa 24; no bajarlo. Con minSdk ≥ 23 las librerías nativas van sin comprimir en el APK, por eso el APK pasa de ~23 MB a ~56 MB (el AAB sigue en ~23 MB).
- Google Play exige `targetSdkVersion` ≥ 36 (Android 16) en 2026: el AAB 1.1.1 (targetSdk 35, versionCode 3) fue rechazado por eso. `android/build.gradle` usa `compileSdkVersion = 36`, `targetSdkVersion = 36` y `buildToolsVersion = "36.0.0"`; no bajarlos.
- Con targetSdk 36, Android 16 activa la navegación predictiva (predictive back) por defecto, pero RN 0.73 no registra `OnBackInvokedCallback`: sin `android:enableOnBackInvokedCallback="false"` en `<application>` de `AndroidManifest.xml`, el botón Atrás físico saca al lanzador desde cualquier pantalla. No quitar ese atributo mientras se use RN 0.73.
- R8/ProGuard está activo en release (`minifyEnabled true`) para responder a la advertencia de Play sobre desofuscación y a la tarjeta de optimización de DEX: `mapping.txt` sale en `android/app/build/outputs/mapping/release/mapping.txt`, se copia a `dist/WikiPotter-v<X.Y.Z>-<fecha>-mapping.txt` y el AAB ya incluye `BUNDLE-METADATA/com.android.tools.build.obfuscation/proguard.map`. `android/gradle.properties` fija `android.enableR8.fullMode=true` (en AGP 8.11 ya es el valor por defecto; explícito para no perder optimización, reducción y ofuscación si cambia el default). Para que R8 optimice de verdad hay que usar `proguard-android-optimize.txt` (el `proguard-android.txt` básico desactiva la optimización). Si se añaden módulos nativos nuevos, revisar `android/app/proguard-rules.pro` (`-keep class` por paquete).
- La sugerencia de Play «Actualiza a la versión 9.0 del AGP» es de prioridad Baja y no se aplicó: AGP 9 exige Gradle 9 y rompe el plugin/API de variantes de RN 0.73.6; con AGP 8.11.1 + R8 full mode + `proguard-android-optimize.txt` la optimización de DEX ya está activa (r8.json lo confirma). Reevaluar AGP 9 solo junto con la migración a RN 0.78+ que también resolvería las páginas de 16 KB.
- Play Console muestra «Informa a los usuarios sobre las características de la versión» si el campo «Novedades de esta versión» (máx. 500 caracteres) queda vacío al crear una versión. Pegar el texto de `play-store/release-notes.md` (o `listing.md` §4) en Play Console → Producción → Crear nueva versión → «Novedades de esta versión» y actualizarlo en cada versión nueva.
- En Windows, `:app:clean` puede fallar con `Unable to delete directory ... android\app\build` / `...\dex\release\minifyReleaseWithR8\classes.dex` porque un daemon de Gradle mantiene el archivo abierto. Solución: `cd android && ./gradlew --stop`, borrar `android/app/build` a mano (`rm -rf app/build`) y volver a lanzar `clean :app:packageDatedRelease`.
- El mensaje de Play «Este App Bundle incluye el archivo de mapeo de ReTrace (mapping.txt) para desofuscar los fallos (crashes) y errores ANR» es informativo: confirma que el AAB de release lleva el `mapping.txt` de R8 y que la compilación está bien configurada; no es error ni advertencia y no requiere acción. Mantener R8 activo y subir el `mapping.txt` en cada versión. El registro completo de mensajes de Play y su estado está en `play-store/revision-play-console.md`.
- Advertencia de Play «código nativo sin símbolos de depuración»: las `.so` precompiladas de RN 0.73.6 / Hermes 0.73.6 vienen sin símbolos y AGP no genera `native-debug-symbols.zip`. Es solo advertencia (no bloquea la publicación); no hay símbolos reales sin recompilar el código nativo.
- Riesgo de páginas de 16 KB: las `.so` `arm64-v8a` de RN 0.73.6 tienen `PT_LOAD p_align = 0x1000` (4 KB), aunque `zipalign -c -P 16` pasa. Play exige 16 KB a apps con targetSdk ≥ 35 desde noviembre de 2025; en el versionCode 3 aún no lo marcó. Si lo bloquea, hay que subir React Native (0.78+) o recompilar los `.so` con alineación de 16 KB.
- `react-native-screens` está fijado en `3.29.0`: versiones 3.37+ no compilan contra RN 0.73.
- `android/build.gradle` sustituye `com.facebook.react:react-native` por `react-android:0.73.6` y fuerza `jvmTarget = 1.8`.
- targetSdk 35 fuerza edge-to-edge: usar `SafeAreaView` de `react-native-safe-area-context` en pantallas sin cabecera.
- hp-api es un servicio público gratuito (onrender): puede tardar en despertar; timeout de Axios a 30 s.
- hp-api no trae `type` ni `light` de hechizos ni fecha de muerte; esos campos quedan vacíos/ocultos.
- Las descripciones de hechizos llegan en inglés desde hp-api y se traducen con `SPELL_TRANSLATIONS`; si la API añade un hechizo nuevo, cae al texto original hasta que se traduzca.
- La caché guarda `characters` y `spells` ya normalizados; las casas siguen siendo catálogo local. Al cambiar el formato hay que subir `CACHE_VERSION` en `src/services/cache.ts`: la clave pasa a `wikipotter:cache:vN` y las `wikipotter:cache:*` antiguas se borran. Con más de 24 h (`CACHE_TTL_MS`) la caché se descarta: sin red tras ese plazo no hay datos guardados.
- El keystore de release se generó localmente y su contraseña solo está en `android/keystore.properties` (ignorado junto con `android/*.keystore`). Hay que respaldar ambos: si se pierden no se podrán publicar actualizaciones en Google Play. En otra máquina, copiar ambos o crear uno nuevo con `keytool`.
- `android/app/build.gradle` cae a firma **debug** si no existe `android/keystore.properties`; por eso el workflow de release aborta si faltan los secretos y verifica `CN=WikiPotter` con `apksigner`/`keytool` antes de publicar. Los `.apk`, `.aab`, `*.keystore`, `*.jks` y `keystore.properties` están en `.gitignore`: nunca se versionan.
- El paquete `com.giutaca123.wikipotter` quedó fijado antes de crear la app en Play Console; cambiarlo después obliga a crear una app nueva y, si se cambia solo en parte (namespace vs applicationId), el `MainActivity` no arranca.
- `android/gradlew` es un script propio que llama a `android/gradle-distribution/bin/gradle` (ignorada en git) y `gradle/wrapper/gradle-wrapper.jar` no es el oficial. En CI no se usa: `.github/workflows/release.yml` instala Gradle 8.13 con `gradle/actions/setup-gradle` (`validate-wrappers: false`) y ejecuta `gradle` directo. No añadir `./gradlew` al workflow.
- La firma de release cambia respecto a la de debug: `adb install -r` falla con `INSTALL_FAILED_UPDATE_INCOMPATIBLE`; hay que desinstalar antes.
- Con el preset `react-native`, las pruebas de componentes necesitan `act()` y desmontar el árbol (`afterEach`) si se modifica el store de Zustand entre pruebas para evitar avisos de `act`.
- NetInfo necesita el permiso `ACCESS_NETWORK_STATE` en `AndroidManifest.xml`; sin él el listener no recibe cambios.
- El estado «sin red» que muestra NetInfo fija el aviso con el mismo texto que usa `loadData` al fallar; al reconectar, `loadData` limpia `error` y guarda la caché. En dispositivo, el primer evento `isConnected=true` tras apagar el modo avión puede llegar antes de que la red esté usable: `loadData` falla y el aviso permanece hasta pulsar Reintentar; en un segundo ciclo de desconexión/reconexión el aviso desaparece solo.
- GitHub Pages solo se pudo activar al hacer público el repo (el plan no admite Pages en repos privados). Si cambia la URL del sitio, hay que actualizar a la vez las canónicas, OG, `robots.txt` y `sitemap.xml` de `docs/`.
- `docs/og-image.png` se generó con `System.Drawing` de PowerShell (degradado morado, icono redondo, textos); el `icon.png` cuadrado de `docs/` es el del lanzador. Si se regenera, mantener 1200×630 y actualizar `og:image:width/height` si cambia.

## Estado: en espera (standby)

El AAB 1.1.3 está listo para subir a Google Play (targetSdk 36, R8 con `mapping.txt`, Atrás corregido, notas de versión preparadas, probado en dispositivo y regenerado con `clean :app:packageDatedRelease`; la publicación sigue en pausa mientras el usuario prepara mejoras de contenido/funcionalidad). El estado de cada mensaje de Play está en `play-store/revision-play-console.md`. Antes de subirlo:

1. Confirmar el keystore de release (respaldo de `android/keystore.properties` y `android/wikipotter-release.keystore`; si se genera uno nuevo, registrarlo como upload key en Play Console).
2. Completar en Play Console ficha de tienda, política de privacidad (usar https://gtamayoc.github.io/WikiPotter/privacidad.html) y formulario Data Safety (la app usa internet y almacenamiento local, sin cuentas ni analítica).
3. Subir el AAB 1.1.3 (`versionCode 5`) y, en «App bundle explorer → Archivos de desofuscación», subir `WikiPotter-v1.1.3-2026-12-26-mapping.txt` si Play no lo detecta solo desde el AAB. Subir `versionCode` en cada AAB nuevo; el 1.1.0 (versionCode 2, minSdk 21), el 1.1.1 (versionCode 3, targetSdk 35) y el 1.1.2 (versionCode 4, ya consumido) no sirven.
4. Pegar las notas de la versión 1.1.3 de `play-store/release-notes.md` en Play Console → Producción → Crear nueva versión → «Novedades de esta versión» para cubrir «Informa a los usuarios sobre las características de la versión».
5. La advertencia de símbolos nativos de Play seguirá apareciendo (RN 0.73 no permite generarlos); es informativa y no bloquea. El aviso de ReTrace/mapping es confirmación de que el AAB está bien configurado.
6. Tras subir la 1.1.3, revisar en Play Console la tarjeta «Optimización de código DEX»: debe mostrar ≈65 % en optimización, ofuscación y reducción con DEX de ~2,9 MB y configuración de R8 detectada. Si Play mantiene la sugerencia de AGP 9.0, es una recomendación de prioridad Baja y no bloquea.
7. Pendientes técnicos opcionales: contraste y tamaños táctiles (48 dp), pruebas de `HouseDetailScreen` y `SpellDetailScreen`, y plan de migración a RN 0.78+ si Play empieza a bloquear por páginas de 16 KB o si se quiere AGP 9.
