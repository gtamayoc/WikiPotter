# Ficha de tienda — Google Play Console (WikiPotter 1.1.4)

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

• LIGERA Y SIN EXTRAS
Gratis, sin registro ni cuentas, sin anuncios y sin analítica. Solo pide dos permisos: internet (para descargar los datos) y estado de red (para avisarte cuando te quedas sin conexión). No accede a tus contactos, ubicación, cámara ni archivos.

• EN ESPAÑOL
Interfaz, fechas (dd/mm/aaaa) y descripciones de los hechizos traducidas al español.

• DATOS ABIERTOS
Los datos se obtienen en vivo de la API pública hp-api y se muestran con fines informativos.

Aviso: WikiPotter es un proyecto no oficial hecho por fans, sin ánimo de lucro. Harry Potter y sus personajes son propiedad de J. K. Rowling y Warner Bros. Entertainment; esta app no está afiliada ni patrocinada por ellos.
```

2038 caracteres.

## 4. Novedades de la versión 1.1.4 (máx. 500 caracteres)

Este es el texto que Play Console pide en «Novedades de esta versión» (aviso «Informa a los usuarios sobre las características de la versión»). También está en `play-store/release-notes.md`, junto con el historial de versiones.

```
Versión 1.1.4: los símbolos de depuración nativos ya van incluidos en el paquete para que Google Play simbolice los fallos nativos y ANR. Mantiene todo lo de la 1.1.3: compatibilidad con Android 16, optimización con R8, botón Atrás corregido, modo sin conexión con caché de 24 horas, búsqueda instantánea, filtro de hechizos, descripciones en español y accesibilidad.
```

367 caracteres.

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
- **Gratis / con anuncios**: Gratis, **sin anuncios**
- **Países**: los que elija el desarrollador (España y Latinoamérica como mercados naturales)

## 7. Formulario de Seguridad de los datos (Data Safety)

Respuestas coherentes con `docs/privacidad.html` y el `AndroidManifest.xml`:

- ¿Tu app recopila o comparte alguno de los tipos de datos de usuario obligatorios? **No**.
- Recopilación y uso de datos: **ningún tipo marcado** (no hay ubicación, información personal, financiera, mensajes, contactos, salud, archivos ni identificadores del dispositivo).
- ¿Los datos se recopilan o comparten? **No** → el resto de secciones (cifrado en tránsito, eliminación de datos, prácticas de seguridad) queda deshabilitado; en «Prácticas de seguridad» marcar **No** en recopilación.
- ¿La app está dirigida a niños? Si se marca **Sí** se activa la política de Familias (requisitos extra). Recomendado: **No** (público general de 13 años en adelante).
- La publicidad y la analítica de terceros: **No**.
- Notas para la revisión (no visibles al público): «La app solo se conecta a la API pública hp-api.onrender.com para descargar datos de la wiki y a las URLs de imágenes que esa API devuelve. Guarda una caché local de 24 h (AsyncStorage). Sin cuentas, analítica ni publicidad.»

## 8. Clasificación de contenido (cuestionario IARC)

- Categoría: **Entretenimiento / Referencia**.
- No hay contenido generado por el usuario, ni compras, ni ubicación, ni comunicación entre usuarios, ni juegos de azar.
- Violencia: la app muestra texto sobre personajes y hechizos de ficción (incluye hechizos como «Avada Kedavra» descritos con palabras); responder con sinceridad (referencias fantásticas leves/no gráficas).
- Resultado esperado: **Para todos (PEGI 3)** o **PEGI 7** según las respuestas; no hay contenido sexual, drogas, ni lenguaje sobrante.

## 9. Acceso a la app

- ¿Alguna parte requiere inicio de sesión? **No**: todas las funciones están disponibles sin cuenta.
- Instrucciones para revisores: no hay datos de prueba que aportar; la app funciona directamente.

## 10. ID de publicidad (Play Console → Contenido de la app → ID de publicidad)

Pregunta de Play: «¿Tu app usa un ID de publicidad? Esto incluye los SDK que tu app importa que usan ID de publicidad».

- Respuesta: **No**.
- Motivo: WikiPotter no muestra anuncios, no usa analítica publicitaria ni importa ningún SDK de anuncios o medición (dependencias: React Native 0.73.6, React Navigation, AsyncStorage, NetInfo, axios, zustand, gesture-handler, safe-area-context, screens).
- Evidencia en el AAB/APK 1.1.4 (`aapt2 dump permissions`): el manifiesto fusionado **no** incluye `com.google.android.gms.permission.AD_ID`. Permisos reales: `android.permission.INTERNET`, `android.permission.ACCESS_NETWORK_STATE`, `android.permission.ACCESS_WIFI_STATE` (NetInfo) y `com.giutaca123.wikipotter.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` (generado por AndroidX/AGP).
- Con targetSdk 36 (Android 13+) Play solo bloquea versiones si se declara **Sí** y falta el permiso `AD_ID`. Al declarar **No** no hay que añadir el permiso, no hay que marcar ningún motivo (Funciones de la app, Estadísticas, Comunicaciones del desarrollador, Publicidad o marketing, Seguridad/cumplimiento, Personalización, Administración de la cuenta) ni **Desactiva los errores de la versión**.
- Si en el futuro se añaden anuncios (p. ej. Google AdMob / `play-services-ads`): cambiar la declaración a **Sí**, marcar el motivo correspondiente (normalmente «Publicidad o marketing»; añadir «Estadísticas» y «Personalización» si aplican); el SDK aporta el permiso `com.google.android.gms.permission.AD_ID` al manifiesto por fusión (o se declara en `AndroidManifest.xml`); actualizar la ficha de Data Safety (sección 7) y `docs/privacidad.html` antes de publicar esa versión.

## 11. Lista de verificación antes de publicar

- [ ] Confirmar correo de contacto
- [ ] Subir el AAB 1.1.4 (versionCode 6) en Producción
- [ ] Subir `WikiPotter-v1.1.4-2026-12-26-mapping.txt` como archivo de desofuscación en «App bundle explorer → Archivos de desofuscación» (si Play no lo detecta solo desde el AAB)
- [ ] Comprobar que el AAB 1.1.4 ya incluye los símbolos nativos en `BUNDLE-METADATA/com.android.tools.build.debugsymbols/<abi>/lib*.so.sym` (240 archivos, 60 por ABI) y que Play no muestra la advertencia de código nativo sin símbolos. El zip `WikiPotter-v1.1.4-2026-12-26-native-debug-symbols.zip` queda como respaldo: si Play no detecta los del AAB, se sube en Play Console → App bundle explorer → versión 6 → pestaña «Descargas» → sección «Recursos» → flecha de carga de los símbolos de depuración
- [ ] Si aún no se ha hecho con el versionCode 5 (1.1.3): subir `WikiPotter-v1.1.3-2026-12-26-native-debug-symbols.zip` en Play Console → App bundle explorer → versión 5 → «Descargas» → «Recursos» → símbolos de depuración para quitar la advertencia de esa versión; o subir directamente la 1.1.4
- [ ] Pegar las notas de la versión 1.1.4 en «Novedades de esta versión» (aviso «Informa a los usuarios sobre las características de la versión»; texto en `release-notes.md` y en la sección 4)
- [ ] Confirmar que Play muestra el aviso de ReTrace/mapping como confirmación informativa (no es error ni advertencia; el AAB está bien configurado)
- [ ] Verificar la tarjeta «Optimización de código DEX» (prioridad Baja) tras subir la 1.1.4: debe mostrar ≈65–66 % en optimización, ofuscación y reducción, configuración de R8 detectada y DEX sin comprimir de ~2,9 MB (antes 1 % y 12 MB). La sugerencia «Actualiza a la versión 9.0 del AGP» no se aplica con RN 0.73.6 (AGP 9 exige Gradle 9 y rompe el plugin de RN); con AGP 8.11.1, R8 full mode y `proguard-android-optimize.txt` la optimización ya está activa
- [ ] Pegar los 4 textos de las secciones 1–4
- [ ] Repasar `revision-play-console.md` para ver el estado de cada mensaje de Play Console
- [ ] Subir icono 512, gráfico destacado y las 6 capturas
- [ ] Pegar URL de política de privacidad y sitio web
- [ ] Completar Data Safety (sección 7), clasificación de contenido (8) y acceso a la app (9)
- [ ] Completar la declaración «ID de publicidad» (sección 10) respondiendo **No** (la app no tiene anuncios, analítica ni SDK que use el ID de publicidad y su manifiesto no lleva `com.google.android.gms.permission.AD_ID`)
- [ ] Revisar países y publicar
