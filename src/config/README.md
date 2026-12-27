# Configuración de anuncios

## Overview
Centraliza el ID del bloque de banner de AdMob que usa `AdBanner`.

## Interface
- `BANNER_AD_UNIT_ID` (`[ads.ts:BANNER_AD_UNIT_ID]`): ID real de producción del banner (`ca-app-pub-5852919395698907/6350789804`).
- `getBannerAdUnitId()` (`[ads.ts:getBannerAdUnitId]`): devuelve `BANNER_AD_UNIT_ID` o, si está vacío, `TestIds.BANNER` de `react-native-google-mobile-ads`.

## Invariants
- El banner debe ser del mismo publicador que el App ID de `app.json` (`react-native-google-mobile-ads.android_app_id`); ambos se cambian a la vez.
- El ID de prueba `TestIds.BANNER` solo se usa como fallback cuando `BANNER_AD_UNIT_ID` está vacío (desarrollo); no genera ingresos.
- `BANNER_AD_UNIT_ID` tiene formato real de AdMob (lo comprueba `AdBanner.test.js`).

## Side Effects
- None (constante y función pura).

## Verification
- Run: `npm test -- --runInBand`
