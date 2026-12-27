# Datos locales

## Overview
Catálogo local de las cuatro casas de Hogwarts (hp-api no publica endpoint de casas) y traducciones al español de las descripciones de hechizos que devuelve hp-api.

## Interface
- `HOUSES` (`[houses.ts:HOUSES]`): array de 4 `House` (Gryffindor, Slytherin, Ravenclaw, Hufflepuff) con ids `'1'`..`'4'`.
- `getHouseById(id)` (`[houses.ts:getHouseById]`): busca una casa en `HOUSES`; devuelve `undefined` si no existe.
- `SPELL_TRANSLATIONS` (`[spellTranslations.ts:SPELL_TRANSLATIONS]`): mapa `nombre en minúsculas → descripción en español` de los hechizos de hp-api.
- `translateSpellDescription(name, english)` (`[spellTranslations.ts:translateSpellDescription]`): devuelve la traducción de `SPELL_TRANSLATIONS[name.trim().toLowerCase()]` o, si no existe, `english ?? ''`.

## Invariants
- `HOUSES` es estático y tiene exactamente 4 entradas con ids únicos `'1'`, `'2'`, `'3'`, `'4'`.
- Las claves de `SPELL_TRANSLATIONS` están en minúsculas y sin recortar el nombre original se normaliza con `trim().toLowerCase()` antes de buscar.
- Si hp-api añade un hechizo sin traducción, se muestra la descripción original en inglés hasta que se añada la clave.

## Side Effects
- None (datos estáticos y funciones puras).

## Verification
- Run: `npm test -- --runInBand`
