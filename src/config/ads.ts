import {TestIds} from 'react-native-google-mobile-ads';

/**
 * ID de bloque del banner (AdMob → Apps → WikiPotter → Bloques de anuncios → Banner).
 *
 * - Con la cadena vacía se usa el ID de prueba de Google: el anuncio se muestra en
 *   desarrollo y pruebas, pero NO genera ingresos.
 * - Para producción: pegar aquí el ID real (p. ej. 'ca-app-pub-1234567890123456/1234567890')
 *   y sustituir también el App ID de prueba de `app.json` por el App ID real de AdMob.
 *   Ver play-store/listing.md §10.
 */
export const BANNER_AD_UNIT_ID = '';

export const getBannerAdUnitId = (): string => BANNER_AD_UNIT_ID || TestIds.BANNER;
