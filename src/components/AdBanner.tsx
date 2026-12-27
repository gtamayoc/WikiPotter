import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  AdsConsent,
  AdsConsentPrivacyOptionsRequirementStatus,
  BannerAd,
  BannerAdSize,
} from 'react-native-google-mobile-ads';
import {getBannerAdUnitId} from '../config/ads';
import {initializeAds} from '../services/ads';

/**
 * Banner de AdMob no invasivo: una sola franja fija al pie de la pantalla de inicio,
 * fuera del contenido (no lo tapa) y sin anuncios a pantalla completa ni intersticiales.
 * Si el consentimiento o la carga fallan, no reserva espacio y la app sigue igual.
 * Donde la normativa lo exige (EEE/Reino Unido), ofrece además el enlace para cambiar
 * las opciones de privacidad (formulario de Google UMP).
 */
export const AdBanner: React.FC = () => {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [privacyOptionsRequired, setPrivacyOptionsRequired] = useState(false);

  useEffect(() => {
    let active = true;
    initializeAds().then(() => {
      if (!active) {
        return;
      }
      AdsConsent.getConsentInfo()
        .then(info => {
          if (
            active &&
            info?.privacyOptionsRequirementStatus ===
              AdsConsentPrivacyOptionsRequirementStatus.REQUIRED
          ) {
            setPrivacyOptionsRequired(true);
          }
        })
        .catch(() => {});
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!ready || (failed && !privacyOptionsRequired)) {
    return null;
  }

  return (
    <View style={styles.container}>
      {failed ? null : (
        <BannerAd
          unitId={getBannerAdUnitId()}
          size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
          onAdFailedToLoad={() => setFailed(true)}
        />
      )}
      {privacyOptionsRequired ? (
        <TouchableOpacity
          style={styles.privacyButton}
          onPress={() => {
            AdsConsent.showPrivacyOptionsForm().catch(() => {});
          }}
          accessibilityRole="button"
          accessibilityLabel="Opciones de privacidad de anuncios"
          hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
        >
          <Text style={styles.privacyText}>Opciones de privacidad de anuncios</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
    paddingVertical: 4,
  },
  privacyButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  privacyText: {
    color: '#5E35B1',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
});
