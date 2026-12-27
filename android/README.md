# Android (proyecto Gradle de WikiPotter)

## Overview
Proyecto Gradle que construye el APK/AAB de WikiPotter a partir del código React Native 0.73.6. La raíz fija versiones de SDK y plugins, sustituye `react-native` por `react-android:0.73.6`, aplica el arreglo de `react-native-google-mobile-ads` para AGP 8 y contiene los scripts de arranque de Gradle y la plantilla de credenciales de firma. El módulo de aplicación está en `app/`.

## Interface
- `build.gradle` — `ext`: `kotlinVersion = "2.0.21"`, `buildToolsVersion = "36.0.0"`, `minSdkVersion = 24`, `compileSdkVersion = 36`, `targetSdkVersion = 36`, `ndkVersion = "25.1.8937393"`; classpath `com.android.tools.build:gradle:8.11.1` y `kotlin-gradle-plugin:2.0.21` `[build.gradle:ext]`.
- `build.gradle` — `allprojects`: `KotlinCompile` con `jvmTarget = '1.8'`; sustitución de `com.facebook.react:react-native` por `com.facebook.react:react-android:0.73.6`; repositorios `node_modules/react-native/android`, `node_modules/jsc-android/dist`, `google()` y `mavenCentral()` `[build.gradle:allprojects]`.
- `build.gradle` — hook `subprojects`: para `react-native-google-mobile-ads` fija `android.namespace = 'io.invertase.googlemobileads'` y `android.buildFeatures.buildConfig = true` `[build.gradle:subprojects]`.
- `build.gradle` — tarea `clean` (`Delete`) que borra `rootProject.buildDir` `[build.gradle:clean]`.
- `settings.gradle` — `rootProject.name = 'WikiPotter'`, aplica `../node_modules/@react-native-community/cli-platform-android/native_modules.gradle` (`applyNativeModulesSettingsGradle`) e incluye `:app` `[settings.gradle]`.
- `gradle.properties` — `org.gradle.jvmargs`, `https.protocols` TLS 1.2/1.3, `android.useAndroidX=true`, `android.enableJetifier=true`, `android.enableR8.fullMode=true` `[gradle.properties]`.
- `gradlew` / `gradlew.bat` — scripts de arranque que delegan en `gradle-distribution/bin/gradle` (local, ignorado por Git); el wrapper estándar no se usa `[gradlew:GRADLE_CMD]`.
- `gradle/wrapper/gradle-wrapper.properties` — `distributionUrl` de Gradle 8.13 `[gradle-wrapper.properties:distributionUrl]`.
- `keystore.properties.example` — plantilla con `storeFile`, `storePassword`, `keyAlias`, `keyPassword` para copiar a `keystore.properties` `[keystore.properties.example]`.
- `app/` — módulo de aplicación Android: [./app/README.md](./app/README.md).

## Invariants
- `minSdkVersion` no puede bajar de 24 y `compileSdkVersion`/`targetSdkVersion` no pueden bajar de 36 (requisitos de Google Play) `[build.gradle:ext]`.
- `kotlinOptions.jvmTarget` debe ser `1.8` en todas las tareas `KotlinCompile` `[build.gradle:allprojects]`.
- La sustitución `react-native` → `react-android:0.73.6` es necesaria porque RN 0.73.6 publica como `react-android` `[build.gradle:allprojects]`.
- El hook de `react-native-google-mobile-ads` debe aplicarse antes de crear variantes: AGP 8 exige `namespace` y desactiva `buildConfig` por defecto en librerías `[build.gradle:subprojects]`.
- `android.enableR8.fullMode=true` mantiene activa la optimización/reducción/ofuscación de R8 `[gradle.properties]`.
- `gradle-distribution/`, `gradle-distribution-bak/`, `build/`, `app/build/`, `.gradle/`, `keystore.properties`, `*.keystore` y `*.jks` están ignorados por Git; `gradlew` exige `gradle-distribution/` presente en local, mientras el CI ejecuta `gradle` 8.13 directamente `[gradlew:GRADLE_CMD]`.
- Las credenciales de `keystore.properties` (y el keystore `wikipotter-release.keystore`) no se versionan y deben respaldarse `[keystore.properties.example]`.

## Side Effects
- Gradle descarga dependencias de Google Maven, Maven Central, la distribución local de Gradle y los directorios de `node_modules`; escribe cachés en `.gradle/` y salidas en `build/` y `app/build/`.
- La tarea `clean` elimina el directorio `build` de la raíz del proyecto `[build.gradle:clean]`.
- `gradlew`/`gradlew.bat` lanzan un proceso Gradle externo ubicado en `android/gradle-distribution/` `[gradlew:GRADLE_CMD]`.
- `settings.gradle` ejecuta `native_modules.gradle`, que registra los módulos nativos de `node_modules` como proyectos Gradle `[settings.gradle]`.

## Verification
- Run (desde `android/`): `./gradlew :app:packageDatedRelease` (o `:app:assembleRelease` / `:app:bundleRelease`), con `ANDROID_HOME` definido; si Gradle falla por certificados en Windows, añadir `-Djavax.net.ssl.trustStoreType=Windows-ROOT -Djavax.net.ssl.trustStore=NONE`
- Run (desde la raíz del repo): `npm test -- --runInBand`
