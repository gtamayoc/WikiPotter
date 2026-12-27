# Ficha de tienda — Google Play Console (WikiPotter 1.1.6)

Textos listos para copiar y pegar en Play Console → **Crecimiento → Presencia en la tienda → Ficha de la tienda principal**. Todo en español (es-ES / es-419; idioma predeterminado de la ficha: **Español (España)** o **Español (Latinoamérica)**).

## 1. Nombre de la app (máx. 30 caracteres)

```
WikiPotter: Wiki Harry Potter
```

29 caracteres. Incluye la marca y las palabras clave «Wiki» y «Harry Potter».

## 2. Descripción breve (máx. 80 caracteres)

```
Personajes, casas y hechizos de Harry Potter en español, sin conexión.
```

70 caracteres. Aparece junto al nombre en los resultados de búsqueda de Play.

## 3. Descripción completa (máx. 4000 caracteres)

```
¿Buscas una wiki de Harry Potter completa, en español y que funcione sin internet? WikiPotter reúne en tu Android a los personajes, las casas de Hogwarts y los hechizos del mundo mágico en una app ligera, rápida y gratis.

• 437 PERSONAJES
Consulta la ficha de cada personaje: casa (Gryffindor, Slytherin, Ravenclaw o Hufflepuff), tipo de sangre, especie, género, fecha de nacimiento, patronus, varita, ojos, cabello, actor y foto. Harry Potter, Hermione Granger, Ron Weasley, Draco Malfoy, Dumbledore, Snape, Voldemort, McGonagall y muchos más, ordenados para encontrar rápido a quien buscas.

• LAS 4 CASAS DE HOGWARTS
Gryffindor, Slytherin, Ravenclaw y Hufflepuff con su fundador, animal, elemento, sala común, colores y la lista real de sus miembros.

• 77 HECHIZOS
Desde Expecto Patronum hasta Expelliarmus, Avada Kedavra o Wingardium Leviosa: cada hechizo con su conjuro, efecto y descripción en español. Filtra por nombre al instante.

• BÚSQUEDA INSTANTÁNEA
Encuentra personajes escribiendo solo unas letras de su nombre y filtra hechizos por conjuro.

• FUNCIONA SIN CONEXIÓN
¿Estás en el metro, en un avión o sin datos? WikiPotter guarda la última descarga en tu teléfono y te muestra los personajes y hechizos igualmente. Al volver la conexión, se actualiza sola. La caché caduca a las 24 horas para mantener los datos al día.

• GRATIS Y SIN REGISTRO
Gratis, sin cuentas ni registro, y sin analítica propia. Se mantiene con un único anuncio discreto (banner de Google AdMob) al pie de la pantalla de inicio, sin anuncios a pantalla completa ni intersticiales. No accede a tus contactos, ubicación precisa, cámara ni archivos.

• EN ESPAÑOL
Interfaz, fechas (dd/mm/aaaa) y descripciones de los hechizos traducidas al español.

• DATOS ABIERTOS
Los datos se obtienen en vivo de la API pública hp-api y se muestran con fines informativos.

Aviso: WikiPotter es un proyecto no oficial hecho por fans, sin ánimo de lucro. Harry Potter y sus personajes son propiedad de J. K. Rowling y Warner Bros. Entertainment; esta app no está afiliada ni patrocinada por ellos.
```

2071 caracteres.

## 4. Novedades de la versión 1.1.6 (máx. 500 caracteres)

Este es el texto que Play Console pide en «Novedades de esta versión» (aviso «Informa a los usuarios sobre las características de la versión»). También está en `play-store/release-notes.md`, junto con el historial de versiones.

```
Versión 1.1.6: corrige la declaración de ID de publicidad de Google Play declarando explícitamente el permiso AD_ID en la app, que ya usaba el banner de Google AdMob. Mantiene todo lo de la 1.1.5: banner discreto al pie de la pantalla de inicio para mantener la app gratis, consentimiento de privacidad en Europa y opción para cambiar la elección, compatibilidad con Android 16, optimización con R8, modo sin conexión, búsqueda instantánea, filtro de hechizos y descripciones en español.
```

487 caracteres.

## 5. Recursos gráficos (en `play-store/`)

| Recurso | Archivo | Especificación Play |
|---|---|---|
| Icono de la app | `assets/icon-512.png` | 512×512, PNG de 32 bits |
| Gráfico destacado | `assets/feature-graphic-1024x500.png` | 1024×500, PNG/JPEG sin transparencia |
| Capturas de teléfono (6) | `screenshots/01-inicio.png` … `06-hechizo.png` | 720×1600 (9:20), tomadas en un Samsung SM-A217M con la app real |
| Capturas alternativas 2:1 (6) | `screenshots-2x1/01-inicio.png` … `06-hechizo.png` | 720×1440, por si Play rechaza el ratio 9:20; son las mismas recortadas abajo |

Orden sugerido: 01 inicio, 02 personaje, 04 casa, 05 hechizos, 06 hechizo, 03 búsqueda. No hay capturas de tablet ni de 7"/10" (opcionales si la app no las anuncia).

## 6. Información de la ficha

- **Política de privacidad**: `https://gtamayoc.github.io/WikiPotter/privacidad.html`
- **Sitio web**: `https://gtamayoc.github.io/WikiPotter/`
- **Correo electrónico de contacto**: `gtamayoc@ufpso.edu.co` (correo público; cámbialo si prefieres otro)
- **Categoría**: Entretenimiento (alternativa: Educación)
- **Etiquetas** (máx. 5): Harry Potter, Wiki, Películas, Libros, Fantasía
- **Tipo de app**: Aplicación (no juego)
- **Gratis / con anuncios**: Gratis, **con anuncios** (un único banner de Google AdMob al pie de la pantalla de inicio)
- **Países**: los que elija el desarrollador (España y Latinoamérica como mercados naturales)

## 7. Formulario de Seguridad de los datos (Data Safety)

Respuestas coherentes con `docs/privacidad.html`, el manifiesto fusionado del AAB/APK y la guía oficial de Google para el SDK de Google Mobile Ads («Provide data safety information», `developers.google.com/admob/android/privacy/play-data-disclosure`). La app usa el SDK mediante `react-native-google-mobile-ads` 14.2.0 → `com.google.android.gms:play-services-ads:23.2.0` y `com.google.android.ump:user-messaging-platform:3.0.0`.

- ¿Tu app recopila o comparte alguno de los tipos de datos de usuario obligatorios? **Sí** (el SDK de Google Mobile Ads recopila y comparte datos para mostrar y medir el banner).
- Tipos de datos que hay que declarar (recopilados y compartidos, no opcionales, cifrados en tránsito con TLS; finalidades: **Publicidad o marketing**, **Estadísticas** y **Prevención de fraudes, seguridad y cumplimiento**):
  - **Ubicación → Ubicación aproximada**: sí (derivada de la IP). Ubicación precisa: **No**.
  - **Actividad en la app → Interacciones con la app**: sí (aperturas de la app, toques, vistas de anuncios).
  - **Rendimiento de la app → Diagnósticos**: sí (registros de fallos, tiempo de inicio, tasa de cuelgues, consumo de energía).
  - **Información e identificadores del dispositivo → ID de dispositivo u otros**: sí (ID de publicidad de Android, ID del conjunto de apps).
  - Resto de tipos (información personal, financiera, salud y estado físico, mensajes, contactos, fotos y vídeos, archivos y documentos, calendario, historial de navegación web): **No**; WikiPotter no tiene cuentas ni analítica propia.
- ¿Los datos se recopilan o comparten? **Sí** → indicar que se cifran en tránsito y que el usuario puede solicitar la eliminación: **No** hay cuentas ni datos de usuario almacenados por la app (la caché local se borra al desinstalar); para cambiar el consentimiento está el enlace «Opciones de privacidad de anuncios» (solo visible donde la normativa lo exige) y en Android se puede restablecer o eliminar el ID de publicidad.
- ¿La app está dirigida a niños? Si se marca **Sí** se activa la política de Familias (requisitos extra). Recomendado: **No** (público general de 13 años en adelante).
- La publicidad y la analítica de terceros: **Publicidad: Sí** (Google AdMob: banner en la pantalla de inicio y consentimiento con Google UMP). **Analítica de terceros: Sí** (Google Mobile Ads mide los anuncios; no hay ninguna otra analítica).
- Notas para la revisión (no visibles al público): «La app se conecta a la API pública hp-api.onrender.com para descargar datos de la wiki y a las URLs de imágenes que esa API devuelve; guarda una caché local de 24 h (AsyncStorage). Sin cuentas ni analítica propia. Muestra un único banner de Google AdMob al pie de la pantalla de inicio y, donde la normativa lo exige (EEE/Reino Unido), pide consentimiento con el formulario de Google UMP antes de cargar anuncios.»

## 8. Clasificación de contenido (cuestionario IARC)

- Categoría: **Entretenimiento / Referencia**.
- No hay contenido generado por el usuario, ni compras, ni comunicación entre usuarios, ni juegos de azar.
- **Anuncios**: la app **contiene anuncios** (un banner de Google AdMob en la pantalla de inicio); responder **Sí** en la pregunta del cuestionario IARC sobre anuncios y en Play Console → Contenido de la app → Anuncios.
- Violencia: la app muestra texto sobre personajes y hechizos de ficción (incluye hechizos como «Avada Kedavra» descritos con palabras); responder con sinceridad (referencias fantásticas leves/no gráficas).
- Resultado esperado: **Para todos (PEGI 3)** o **PEGI 7** según las respuestas; no hay contenido sexual, drogas, ni lenguaje sobrante.

## 9. Acceso a la app

- ¿Alguna parte requiere inicio de sesión? **No**: todas las funciones están disponibles sin cuenta.
- Instrucciones para revisores: no hay datos de prueba que aportar; la app funciona directamente.

## 10. ID de publicidad (Play Console → Contenido de la app → ID de publicidad)

Pregunta de Play: «¿Tu app usa un ID de publicidad? Esto incluye los SDK que tu app importa que usan ID de publicidad».

- Respuesta desde la 1.1.5 (versionCode 7): **Sí**. Desde la 1.1.6 (versionCode 8) el permiso `com.google.android.gms.permission.AD_ID` se declara **además explícitamente** en `android/app/src/main/AndroidManifest.xml` (antes llegaba solo por fusión desde `play-services-ads`), para que el manifiesto final siempre lo incluya y desaparezca el error de Play «Un archivo de manifiesto en uno de tus artefactos activos no incluye el permiso com.google.android.gms.permission.AD_ID».
- Motivos que hay que marcar:
  - **Publicidad o marketing** (mostrar y medir el banner de Google AdMob).
  - **Estadísticas** (medición de anuncios e informes del SDK de Google Mobile Ads).
  - **Seguridad, cumplimiento y prevención de fraudes** (detección de fraude y tráfico no válido).
  - No marcar «Desactiva los errores de la versión»: el permiso `com.google.android.gms.permission.AD_ID` sí está en el manifiesto fusionado.
- Motivo: WikiPotter integra Google AdMob mediante `react-native-google-mobile-ads` 14.2.0 → `com.google.android.gms:play-services-ads:23.2.0` y el SDK de consentimiento UMP `com.google.android.ump:user-messaging-platform:3.0.0`.
- Evidencia en el AAB/APK 1.1.6 (`aapt2 dump permissions` y `AndroidManifest.xml` del AAB): el manifiesto fusionado **incluye** `com.google.android.gms.permission.AD_ID` (declarado explícitamente en `android/app/src/main/AndroidManifest.xml` y aportado también por `play-services-ads`). Otros permisos reales: `android.permission.INTERNET`, `android.permission.ACCESS_NETWORK_STATE`, `android.permission.ACCESS_WIFI_STATE` (NetInfo), `android.permission.WAKE_LOCK` (play-services-ads), `com.google.android.gms.permission.ACCESS_ADSERVICES_AD_ID`, `ACCESS_ADSERVICES_ATTRIBUTION` y `ACCESS_ADSERVICES_TOPICS` (play-services-ads, Privacy Sandbox) y `com.giutaca123.wikipotter.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` (AndroidX/AGP). Verificar la lista exacta con `aapt2 dump permissions` del APK.
- **Error de Play «un artefacto activo no incluye AD_ID»**: el AAB 1.1.5 (versionCode 7) ya incluía el permiso, así que el error lo provoca un artefacto activo anterior (1.1.3/versionCode 5 o anteriores, sin AdMob). Se resuelve subiendo la 1.1.6 (versionCode 8) a **todas** las pistas activas que aún tengan una versión anterior (Producción y cualquier pista de pruebas), o desactivando las versiones antiguas de las pistas de pruebas; la declaración de ID de publicidad es de la app, no de una versión concreta, y Play la vuelve a evaluar con el AAB nuevo.
- El manifest de release lleva `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-5852919395698907~9771160063"/>` (App ID **real** de AdMob de WikiPotter, el mismo que `app.json` → `react-native-google-mobile-ads.android_app_id`; el bloque de banner real es `ca-app-pub-5852919395698907/6350789804`, en `src/config/ads.ts` → `BANNER_AD_UNIT_ID`). Los IDs de prueba de Google (`ca-app-pub-3940256099942544…`) quedan solo como fallback de desarrollo si `BANNER_AD_UNIT_ID` está vacío y en el mock de Jest.
- Historial: en la 1.1.4 y anteriores la declaración era **No** (sin anuncios ni SDK de publicidad); con AdMob pasa a **Sí** y hay que actualizar a la vez Data Safety (sección 7), «Contiene anuncios» (secciones 6 y 8) y `docs/privacidad.html` (ya actualizada).

## 11. Lista de verificación antes de publicar

**AdMob (requiere cuenta de AdMob):**

- [x] Crear la app en AdMob (app «WikiPotter», plataforma Android, sin listar aún en tiendas) y obtener su **App ID** real `ca-app-pub-5852919395698907~9771160063`. Pegado en `app.json` → `react-native-google-mobile-ads.android_app_id` (prefijos «WikiPotter»/«demo» del texto copiado de AdMob descartados: no forman parte del ID).
- [x] Crear en AdMob → «Unidades de anuncio» un **banner** para WikiPotter con el ID real `ca-app-pub-5852919395698907/6350789804`, pegado en `src/config/ads.ts` → `BANNER_AD_UNIT_ID` (si se deja vacío en desarrollo, usa el banner de prueba de Google `ca-app-pub-3940256099942544/6300978111`; el test de `AdBanner` comprueba que el ID configurado tiene formato real y no es el de prueba).
- [ ] En AdMob → Privacidad y mensajería → «Mensajes» → «Mensajes de privacidad y de usuarios»: crear y publicar el mensaje **GDPR** (y **IDFA/EEA** si aplica) para que Google UMP muestre el formulario de consentimiento en el EEE/Reino Unido/Suiza. **Pendiente**: la app ya llama a `AdsConsent.requestInfoUpdate()` + `loadAndShowConsentFormIfRequired()` antes de inicializar el SDK y muestra «Opciones de privacidad de anuncios» cuando la normativa lo exige, pero sin el mensaje publicado en AdMob no habrá formulario en esas regiones.
- [x] Recompilar y firmar la 1.1.5 con los IDs reales (`clean :app:packageDatedRelease`), verificar que `aapt2 dump xmltree` del manifiesto lleva el App ID real y probar en dispositivo antes de subirla.
- [x] Recompilar y firmar la 1.1.6 (versionCode 8) con `com.google.android.gms.permission.AD_ID` declarado explícitamente en `AndroidManifest.xml` (`clean :app:packageDatedRelease`), verificar el permiso en el APK y en el manifiesto del AAB, y probar en dispositivo.

**Al subir la 1.1.6 (versionCode 8) a Play Console:**

- [ ] Confirmar correo de contacto
- [ ] Subir el AAB 1.1.6 (`WikiPotter-v1.1.6-2026-12-26.aab`, versionCode 8) en Producción
- [ ] Subir la 1.1.6 también a cualquier pista de pruebas (interna/cerrada/abierta) que aún tenga activa una versión anterior a la 1.1.5 (sin `AD_ID`), o desactivar esas versiones antiguas: el error «Un archivo de manifiesto en uno de tus artefactos activos no incluye el permiso com.google.android.gms.permission.AD_ID» se refiere a esos artefactos activos
- [ ] Subir `WikiPotter-v1.1.6-2026-12-26-mapping.txt` como archivo de desofuscación en «App bundle explorer → Archivos de desofuscación» (si Play no lo detecta solo desde el AAB)
- [ ] Comprobar que el AAB 1.1.6 incluye los símbolos nativos en `BUNDLE-METADATA/com.android.tools.build.debugsymbols/<abi>/lib*.so.sym` (240 archivos, 60 por ABI) y que Play no muestra la advertencia de código nativo sin símbolos. El zip `WikiPotter-v1.1.6-2026-12-26-native-debug-symbols.zip` queda como respaldo: si Play no detecta los del AAB, se sube en Play Console → App bundle explorer → versión 8 → pestaña «Descargas» → sección «Recursos» → flecha de carga de los símbolos de depuración
- [ ] Pegar las notas de la versión 1.1.6 en «Novedades de esta versión» (aviso «Informa a los usuarios sobre las características de la versión»; texto en `release-notes.md` y en la sección 4)
- [ ] Confirmar que Play muestra el aviso de ReTrace/mapping como confirmación informativa (no es error ni advertencia; el AAB está bien configurado)
- [ ] Verificar la tarjeta «Optimización de código DEX» (prioridad Baja) tras subir la 1.1.6: debe seguir mostrando R8 activo en optimización, ofuscación y reducción (≈77–78 % con AdMob) y DEX de ~6,1 MB. La sugerencia «Actualiza a la versión 9.0 del AGP» no se aplica con RN 0.73.6 (AGP 9 exige Gradle 9 y rompe el plugin de RN); con AGP 8.11.1, R8 full mode y `proguard-android-optimize.txt` la optimización ya está activa
- [ ] Pegar los 4 textos de las secciones 1–4 (sección 3 actualizada: bloque «• GRATIS Y SIN REGISTRO»)
- [ ] Repasar `revision-play-console.md` para ver el estado de cada mensaje de Play Console
- [ ] Subir icono 512, gráfico destacado y las 6 capturas
- [ ] Pegar URL de política de privacidad (https://gtamayoc.github.io/WikiPotter/privacidad.html, ya actualizada con la sección de publicidad) y sitio web
- [ ] Completar Data Safety (sección 7): **Sí** recopila/comparte; marcar Ubicación aproximada, Interacciones con la app, Diagnósticos e ID de dispositivo u otros; finalidades Publicidad o marketing, Estadísticas y Prevención de fraudes, seguridad y cumplimiento; cifrado en tránsito Sí; publicidad de terceros Sí (Google AdMob) y analítica de terceros Sí
- [ ] Marcar «Contiene anuncios» en Contenido de la app → Anuncios y responder **Sí** en la pregunta de anuncios del cuestionario IARC (sección 8)
- [ ] Completar la declaración «ID de publicidad» (sección 10) respondiendo **Sí** con los motivos «Publicidad o marketing», «Estadísticas» y «Seguridad, cumplimiento y prevención de fraudes», **sin** marcar «Desactiva los errores de la versión» (el manifiesto incluye `com.google.android.gms.permission.AD_ID`)
- [ ] Completar acceso a la app (sección 9)
- [ ] Revisar países y publicar

**Versiones anteriores (si aún no se han hecho):**

- [ ] Si el versionCode 5 (1.1.3) sigue mostrando la advertencia de símbolos nativos: subir `WikiPotter-v1.1.3-2026-12-26-native-debug-symbols.zip` en Play Console → App bundle explorer → versión 5 → «Descargas» → «Recursos» → símbolos de depuración; o subir directamente la 1.1.6 (que además corrige el error de `AD_ID`)
