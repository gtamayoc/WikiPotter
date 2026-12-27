# Revisión de mensajes de Google Play Console

Registro de los mensajes que Play Console devolvió al subir los AAB (versiones 1.1.0 a 1.1.3) y su estado.
Actualizado: 26-12-2026 (versión 1.1.3, versionCode 5).

Leyenda: ✅ Cumplido · ℹ️ Informativo (no requiere acción) · ⚠️ Advertencia no bloqueante · ⏳ Pendiente / vigilancia

## Mensajes y estado

| Mensaje de Play Console | Tipo | Estado | Detalle y evidencia |
|---|---|---|---|
| «La protección automática de Play requiere una versión mínima del SDK de 24 o una versión posterior. El paquete de aplicación subido tiene una versión mínima del SDK de 21…» (versionCode 2 / 1.1.0) | Error | ✅ Cumplido desde 1.1.1 (versionCode 3) | `minSdkVersion = 24` (Android 7.0) en `android/build.gradle`; verificado con `aapt2 dump badging` (`minSdkVersion:'24'`). |
| «En este momento, la app se orienta al nivel de API 35… debe estar orientada, por lo menos, al nivel de API 36» (versionCode 3 / 1.1.1) | Error | ✅ Cumplido desde 1.1.2 (versionCode 4) | `compileSdkVersion = 36`, `targetSdkVersion = 36` y `buildToolsVersion = "36.0.0"` en `android/build.gradle`; verificado con `aapt2 dump badging` (`targetSdkVersion:'36'`). |
| «No hay un archivo de desofuscación asociado con este App Bundle…» (versionCode 3 / 1.1.1) | Advertencia | ✅ Cumplido desde 1.1.2 (versionCode 4) | R8 activo en release (`minifyEnabled true`, `proguard-android-optimize.txt`, `proguard-rules.pro`, `android.enableR8.fullMode=true`). `mapping.txt` queda embebido en el AAB (`BUNDLE-METADATA/com.android.tools.build.obfuscation/proguard.map`) y se copia a `android/app/build/outputs/dist/WikiPotter-v<X.Y.Z>-<fecha>-mapping.txt` para subirlo también en «App bundle explorer → Archivos de desofuscación». |
| «Este App Bundle incluye el archivo de mapeo de ReTrace (mapping.txt) para desofuscar los fallos (crashes) y errores ANR» | ℹ️ Informativo | ✅ Cumplido (confirmación) | No es un error ni una advertencia: confirma que el AAB de release lleva el `mapping.txt` de R8 y que la compilación está bien configurada. No requiere acción; recordar mantener R8 activo y conservar el `mapping.txt` de cada versión. |
| «Optimización de código DEX — Baja… Actualiza a la versión 9.0 del AGP y usa R8 para optimizar el rendimiento» (versionCode 3 / 1.1.1: ofuscación 1 %, DEX 12 MB) | Recomendación (prioridad Baja) | ✅ Cubierto desde 1.1.2 (versionCode 4) | R8 full mode con optimización, ofuscación, reducción y modificación de acceso activas. `r8.json` del AAB: R8 8.11.18, `isProGuardCompatibilityModeEnabled=false`, stats 33.8 / 35.25 / 34.94 (≈65–66 % optimizado/ofuscado/reducido) y un único `classes.dex` de 2 927 544 B (~2,9 MB frente a 12 MB). No se actualizó a AGP 9.0: exige Gradle 9 y rompe RN 0.73.6; la recomendación es de prioridad Baja y no bloquea. |
| «Informa a los usuarios sobre las características de la versión» | Requisito de Play Console al publicar | ✅ Preparado para 1.1.3 (versionCode 5) | Play pide el texto de «Novedades de esta versión» (máx. 500 caracteres) al crear cada versión. Texto listo en `play-store/release-notes.md` y en `play-store/listing.md` §4. Pegar en Play Console → Producción → Crear nueva versión → «Novedades de esta versión». |
| «Este App Bundle contiene código nativo y no subiste símbolos de depuración…» | Advertencia | ⚠️ No bloqueante | Las `.so` precompiladas de RN 0.73.6 / Hermes 0.73.6 vienen sin símbolos y AGP no genera `native-debug-symbols.zip`. Solo se resolvería recompilando el código nativo o migrando a RN 0.78+. |
| Riesgo de páginas de 16 KB (observación propia; Play aún no lo marcó) | Vigilancia | ⏳ Pendiente | Las `.so` `arm64-v8a` de RN 0.73.6 tienen `PT_LOAD p_align = 0x1000` (4 KB), aunque `zipalign -c -P 16` pasa. Si Play lo bloquea: migrar a RN 0.78+ o recompilar los `.so` con alineación de 16 KB. |
| Botón Atrás con targetSdk 36 (navegación predictiva) | Regresión corregida | ✅ Cumplido desde 1.1.2 (versionCode 4) | `android:enableOnBackInvokedCallback="false"` en `AndroidManifest.xml`; probado en SM-A217M: Atrás y «Cerrar» vuelven a la pantalla anterior. |

## Checklist de cada nueva versión (antes de subir a Play)

- [ ] Subir `versionCode`/`versionName` al inicio de `android/app/build.gradle`.
- [ ] `clean :app:packageDatedRelease` y verificar `SHA256SUMS.txt` con `sha256sum -c`.
- [ ] Comprobar `aapt2 dump badging` (`versionCode`, `versionName`, `minSdkVersion:'24'`, `targetSdkVersion:'36'`), firma `CN=WikiPotter` en APK y AAB (`apksigner`/`keytool`) y `zipalign -c -P 16`.
- [ ] Subir el AAB `android/app/build/outputs/dist/WikiPotter-v<X.Y.Z>-<fecha>.aab`.
- [ ] Subir `dist/WikiPotter-v<X.Y.Z>-<fecha>-mapping.txt` en «App bundle explorer → Archivos de desofuscación» si Play no lo detecta solo desde el AAB.
- [ ] Pegar las notas de versión de `play-store/release-notes.md` en «Novedades de esta versión» (aviso «Informa a los usuarios sobre las características de la versión»).
- [ ] Confirmar en Play Console que el aviso de ReTrace/mapping aparece como confirmación (no como error) y que la tarjeta DEX muestra R8 activo (≈65 % y DEX ~2,9 MB).
- [ ] Revisar que las advertencias restantes sean solo las informativas/no bloqueantes (símbolos nativos).
- [ ] Probar el APK en el dispositivo (`adb install -r`, arranque, navegación y logcat sin errores).
