# WikiPotter Android Native Package (`com.giutaca123.wikipotter`)

## Overview
Puntos de entrada Kotlin de la app Android. `MainActivity` aloja el componente raíz de React Native y `MainApplication` configura el `ReactNativeHost` (autolink de módulos nativos) y carga las librerías nativas con SoLoader. El paquete coincide con el `namespace` y el `applicationId` declarados en `android/app/build.gradle`.

## Interface
- `MainActivity` (extiende `ReactActivity`) — `getMainComponentName()` devuelve `"WikiPotter"` `[MainActivity.kt:MainActivity.getMainComponentName]`.
- `MainApplication` (extiende `Application`, implementa `ReactApplication`) — propiedad `reactNativeHost` con `useDeveloperSupport = BuildConfig.DEBUG`, `packages = PackageList(this).packages`, `getJSMainModuleName()` = `"index"` `[MainApplication.kt:MainApplication]`.
- `MainApplication.onCreate()` inicializa SoLoader `[MainApplication.kt:MainApplication.onCreate]`.

## Invariants
- `getMainComponentName()` debe coincidir con el componente registrado en `index.js` (`"WikiPotter"`) `[MainActivity.kt:MainActivity.getMainComponentName]`.
- `getJSMainModuleName()` devuelve `"index"` `[MainApplication.kt:MainApplication.getJSMainModuleName]`.
- El soporte de desarrollo depende de `BuildConfig.DEBUG` `[MainApplication.kt:MainApplication.getUseDeveloperSupport]`.
- El manifiesto referencia `.MainActivity` como actividad launcher (`exported="true"`, `launchMode="singleTask"`) y `.MainApplication` como `android:name` `[AndroidManifest.xml:application/activity]`; R8 conserva el paquete con `-keep class com.giutaca123.wikipotter.**` `[proguard-rules.pro]`.
- El paquete no debe renombrarse: `namespace` y `applicationId` en `android/app/build.gradle` deben seguir siendo `com.giutaca123.wikipotter` `[app/build.gradle:namespace]`.

## Side Effects
- `SoLoader.init(this, false)` carga las librerías nativas (RN/Hermes) al crear la aplicación `[MainApplication.kt:MainApplication.onCreate]`.
- `PackageList(this).packages` enlaza los módulos nativos autolinkados (AsyncStorage, NetInfo, screens, gesture-handler, safe-area-context, google-mobile-ads) `[MainApplication.kt:MainApplication.getPackages]`.

## Verification
- Run: `npm test -- --runInBand` (desde la raíz del repo; el módulo Android no tiene tests propios)
