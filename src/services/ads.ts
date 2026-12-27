import mobileAds, {AdsConsent, MaxAdContentRating} from 'react-native-google-mobile-ads';

let initPromise: Promise<void> | null = null;

const bootAds = async (): Promise<void> => {
  // Consentimiento (Google UMP): en el EEE/Reino Unido muestra el formulario si es
  // obligatorio; en el resto de regiones no se muestra nada. Los anuncios solo se
  // inicializan después de resolver el consentimiento.
  await AdsConsent.requestInfoUpdate();
  await AdsConsent.loadAndShowConsentFormIfRequired();
  const ads = mobileAds();
  await ads.setRequestConfiguration({
    maxAdContentRating: MaxAdContentRating.PG,
  });
  await ads.initialize();
};

/**
 * Inicializa AdMob una sola vez (consentimiento UMP + SDK). Los anuncios son
 * opcionales: si algo falla se silencia y la app sigue funcionando igual.
 */
export const initializeAds = (): Promise<void> => {
  if (!initPromise) {
    initPromise = bootAds().catch(error => {
      // Permite reintentar en la siguiente llamada (p. ej. al recuperar la red).
      initPromise = null;
      if (__DEV__) {
        // eslint-disable-next-line no-console
        console.warn('No se pudieron inicializar los anuncios', error);
      }
    });
  }
  return initPromise;
};
