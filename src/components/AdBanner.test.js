jest.mock('../services/ads', () => ({
  initializeAds: jest.fn(),
}));

import React from 'react';
import renderer, {act} from 'react-test-renderer';
import {View} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {AdsConsent, BannerAd, BannerAdSize, TestIds} from 'react-native-google-mobile-ads';
import {AdBanner} from './AdBanner';
import {initializeAds} from '../services/ads';
import {BANNER_AD_UNIT_ID} from '../config/ads';

const flush = async () => {
  await act(async () => {
    await new Promise(resolve => setImmediate(resolve));
  });
};

beforeEach(() => {
  jest.clearAllMocks();
  initializeAds.mockResolvedValue(undefined);
  AdsConsent.getConsentInfo.mockResolvedValue({
    privacyOptionsRequirementStatus: 'NOT_REQUIRED',
  });
});

test('no muestra nada hasta terminar la inicialización de anuncios', async () => {
  let resolveAds;
  initializeAds.mockReturnValue(
    new Promise(resolve => {
      resolveAds = resolve;
    }),
  );
  let tree;
  await act(async () => {
    tree = renderer.create(<AdBanner />);
  });
  expect(tree.root.findAllByType(BannerAd)).toHaveLength(0);
  await act(async () => {
    resolveAds();
  });
  expect(tree.root.findAllByType(BannerAd)).toHaveLength(1);
});

test('muestra el banner con el ID configurado y tamaño adaptativo', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(<AdBanner />);
  });
  await flush();
  const banner = tree.root.findByType(BannerAd);
  expect(initializeAds).toHaveBeenCalledTimes(1);
  expect(banner.props.unitId).toBe(BANNER_AD_UNIT_ID);
  expect(banner.props.size).toBe(BannerAdSize.ANCHORED_ADAPTIVE_BANNER);
});

test('el ID del banner es real de AdMob y no el de prueba de Google', () => {
  expect(BANNER_AD_UNIT_ID).toMatch(/^ca-app-pub-\d{16}\/\d{10}$/);
  expect(BANNER_AD_UNIT_ID).not.toBe(TestIds.BANNER);
});

test('si el anuncio falla al cargar se oculta sin dejar hueco', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(<AdBanner />);
  });
  await flush();
  await act(async () => {
    tree.root.findByType(BannerAd).props.onAdFailedToLoad(new Error('no fill'));
  });
  expect(tree.root.findAllByType(BannerAd)).toHaveLength(0);
  expect(tree.root.findAllByType(View)).toHaveLength(0);
});

test('fuera de EEE no muestra el enlace de opciones de privacidad', async () => {
  let tree;
  await act(async () => {
    tree = renderer.create(<AdBanner />);
  });
  await flush();
  expect(tree.root.findAllByType(TouchableOpacity)).toHaveLength(0);
});

test('si la normativa lo exige muestra el enlace para cambiar el consentimiento', async () => {
  AdsConsent.getConsentInfo.mockResolvedValue({
    privacyOptionsRequirementStatus: 'REQUIRED',
  });
  let tree;
  await act(async () => {
    tree = renderer.create(<AdBanner />);
  });
  await flush();
  const link = tree.root.findByType(TouchableOpacity);
  expect(link.props.accessibilityLabel).toBe('Opciones de privacidad de anuncios');
  await act(async () => {
    link.props.onPress();
  });
  expect(AdsConsent.showPrivacyOptionsForm).toHaveBeenCalledTimes(1);
});

test('el enlace de privacidad sigue visible aunque el anuncio falle', async () => {
  AdsConsent.getConsentInfo.mockResolvedValue({
    privacyOptionsRequirementStatus: 'REQUIRED',
  });
  let tree;
  await act(async () => {
    tree = renderer.create(<AdBanner />);
  });
  await flush();
  await act(async () => {
    tree.root.findByType(BannerAd).props.onAdFailedToLoad(new Error('no fill'));
  });
  expect(tree.root.findAllByType(BannerAd)).toHaveLength(0);
  expect(tree.root.findAllByType(TouchableOpacity)).toHaveLength(1);
});
