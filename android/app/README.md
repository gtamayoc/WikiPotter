# app (módulo Android de WikiPotter)

## Overview
Módulo de aplicación Android (`com.android.application` + `org.jetbrains.kotlin.android`). Su `build.gradle` fija versión y fecha de compilación, genera el bundle JS de release, configura la firma y R8, incrusta los símbolos nativos en el AAB y empaqueta los artefactos versionados. Incluye reglas ProGuard, el manifiesto, los recursos y las fuentes Kotlin bajo `src/`.

## Interface
- `bundleReleaseJs` (tarea `Exec`): ejecuta `node node_modules/react-native/cli.js bundle --platform android --dev false --entry-file index.js --bundle-output build/generated/bundle/index.android.bundle --assets-dest build/generated/bundle/res` `[app/build.gradle:bundleReleaseJs]`; su salida se añade a los source sets `release.assets` y `release.res`, y `preReleaseBuild` depende de ella `[app/build.gradle:sourceSets.release]`.
- `NativeSymbolTablesTask` (clase abstracta de Gradle): tarea personalizada con `nativeLibs` (entrada) y `outputDir` (salida); copia cada `.so` como `<abi>/<name>.so.sym` `[app/build.gradle:NativeSymbolTablesTask.embed]`.
- `embedNativeSymbolsRelease` (tarea `NativeSymbolTablesTask`): depende de `mergeReleaseNativeLibs`, toma las `.so` de `intermediates/merged_native_libs/release/mergeReleaseNativeLibs/out/lib` y se añade a `MultipleArtifact.NATIVE_SYMBOL_TABLES` del variant release `[app/build.gradle:embedNativeSymbolsRelease]`.
- `packageDatedRelease` (tarea `Copy`, depende de `assembleRelease` y `bundleRelease`): copia AAB, APK, `mapping.txt` y `native-debug-symbols.zip` a `build/outputs/dist` con nombres `WikiPotter-v<versionName>-<buildDate>.aab|.apk|-mapping.txt|-native-debug-symbols.zip` `[app/build.gradle:packageDatedRelease]`.
- Versión y fecha: `appVersionCode = 8`, `appVersionName = "1.1.6"`, `buildDate` con formato `yyyy-MM-dd` `[app/build.gradle:appVersionCode]`.
- `android`: bloque raíz con `compileSdkVersion` heredado de `rootProject.ext` y `namespace` `com.giutaca123.wikipotter` `[app/build.gradle:android]`.
- `android.defaultConfig`: `applicationId` `com.giutaca123.wikipotter`, `minSdkVersion`/`targetSdkVersion` heredados de `rootProject.ext`, `buildConfigField` `BUILD_DATE`, `ndk { debugSymbolLevel 'SYMBOL_TABLE' }` `[app/build.gradle:android.defaultConfig]`.
- `buildTypes.release`: `minifyEnabled true` con `proguard-android-optimize.txt` + `app/proguard-rules.pro`; `signingConfig` = config `release` (desde `android/keystore.properties`) si existe, si no `debug` `[app/build.gradle:buildTypes.release]`.
- `applicationVariants`: el APK de release se llama `WikiPotter-v<versionName>-<buildDate>.apk` `[app/build.gradle:outputFileName]`.
- Dependencias: `com.facebook.react:react-android:0.73.6`, `com.facebook.react:hermes-android:0.73.6` y los módulos nativos autolinkados por `native_modules.gradle` `[app/build.gradle:dependencies]`.
- Reglas R8: `-keep` para `com.facebook.hermes.**`, AsyncStorage, NetInfo, screens, gesture-handler, safe-area-context, `com.giutaca123.wikipotter.**`, `io.invertase.googlemobileads.**` y `com.google.android.gms.internal.consent_sdk.**` `[app/proguard-rules.pro]`.
- Manifiesto: permisos `INTERNET`, `ACCESS_NETWORK_STATE` y `com.google.android.gms.permission.AD_ID`; `application` `.MainApplication`, `allowBackup="false"`, `enableOnBackInvokedCallback="false"`, actividad launcher `.MainActivity` `[app/src/main/AndroidManifest.xml]`.
- Recursos: `res/values/strings.xml` (`app_name` = «Wiki Potter»), `colors.xml` (paleta y `ic_launcher_background` `#7B1FA2`), `styles.xml` (`AppTheme` sobre `Theme.AppCompat.Light.NoActionBar`), icono adaptativo en `res/mipmap-anydpi-v26/ic_launcher*.xml` + `res/drawable/ic_launcher_foreground.xml` y PNG heredados en `res/mipmap-*` `[app/src/main/res]`.
- Código Kotlin: `src/main/java/com/giutaca123/wikipotter/README.md` vía [./src/README.md](./src/README.md).

## Invariants
- `appVersionCode` y `appVersionName` se definen al inicio de `app/build.gradle` y alimentan manifiesto, `BuildConfig`, nombre del APK y artefactos de `packageDatedRelease`; cada subida a Play exige incrementar `versionCode` `[app/build.gradle:appVersionCode]`.
- Los builds de release requieren el bundle JS generado por `bundleReleaseJs` antes de empaquetar (`preReleaseBuild dependsOn bundleRelease`).
- Si `android/keystore.properties` no existe o su `storeFile` no apunta a un archivo existente, la release se firma con el keystore de debug `[app/build.gradle:hasReleaseKeystore]`.
- `namespace` y `applicationId` deben permanecer en `com.giutaca123.wikipotter`; las clases del paquete se conservan con `-keep class com.giutaca123.wikipotter.**` `[app/proguard-rules.pro]`.
- `android:enableOnBackInvokedCallback="false"` es obligatorio con React Native 0.73 y targetSdk 36 (sin él, Atrás sale al lanzador) `[app/src/main/AndroidManifest.xml:application]`.
- `com.google.android.gms.permission.AD_ID` se declara explícitamente aunque `play-services-ads` ya lo aporte por fusión `[app/src/main/AndroidManifest.xml:uses-permission]`.
- No registrar una tarea `Zip` propia sobre `build/outputs/native-debug-symbols/release/native-debug-symbols.zip`: AGP la escribe con `mergeReleaseNativeDebugMetadata` `[app/build.gradle:packageDatedRelease]`.
- `debugSymbolLevel 'SYMBOL_TABLE'` + `embedNativeSymbolsRelease` mantienen los 240 `.so.sym` en `BUNDLE-METADATA/com.android.tools.build.debugsymbols/` del AAB `[app/build.gradle:embedNativeSymbolsRelease]`.
- Las reglas `-keep` de R8 deben mantenerse para los módulos nativos y AdMob, que no publican consumer rules completas `[app/proguard-rules.pro]`.

## Side Effects
- `bundleReleaseJs` lanza un proceso Node que escribe `build/generated/bundle/index.android.bundle` y los recursos de imagen exportados `[app/build.gradle:bundleReleaseJs]`.
- `embedNativeSymbolsRelease` borra y recrea su directorio de salida y duplica los bytes de cada `.so` como `.so.sym` `[app/build.gradle:NativeSymbolTablesTask.embed]`.
- Los builds de release escriben APK/AAB, `mapping.txt` de R8 y zip de símbolos nativos en `build/outputs/` y firman con el keystore de release (o el de debug) `[app/build.gradle:buildTypes.release]`.
- `packageDatedRelease` copia esos artefactos a `build/outputs/dist` con el nombre versionado `[app/build.gradle:packageDatedRelease]`.

## Verification
- Run (desde `android/`): `./gradlew :app:bundleRelease` / `:app:assembleRelease` / `:app:packageDatedRelease` (con `ANDROID_HOME` definido; si falla por certificados TLS, añadir `-Djavax.net.ssl.trustStoreType=Windows-ROOT -Djavax.net.ssl.trustStore=NONE`)
- Run (desde la raíz del repo): `npm test -- --runInBand`
