import {TestIds} from 'react-native-google-mobile-ads';

/**
 * ID del bloque de banner de AdMob (AdMob → Apps → WikiPotter → Bloques de anuncios → Banner).
 * Es el ID real de producción: genera ingresos y muestra anuncios reales.
 *
 * El App ID correspondiente está en `app.json` (`react-native-google-mobile-ads.android_app_id`);
 * ambos deben ser del mismo publicador y se cambian a la vez para no mezclar IDs reales y de prueba.
 * Si se deja vacío (solo para desarrollo) se usa el ID de prueba de Google `TestIds.BANNER`, que
 * no genera ingresos. Ver play-store/listing.md §10.
 */
export const BANNER_AD_UNIT_ID = 'ca-app-pub-5852919395698907/6350789804';

export const getBannerAdUnitId = (): string => BANNER_AD_UNIT_ID || TestIds.BANNER;
