const loadAds = () => {
  jest.resetModules();
  const lib = require('react-native-google-mobile-ads');
  const {initializeAds} = require('./ads');
  return {lib, initializeAds};
};

test('pide consentimiento, configura el contenido y luego inicializa el SDK', async () => {
  const {lib, initializeAds} = loadAds();
  const order = [];
  lib.AdsConsent.requestInfoUpdate.mockImplementation(() => {
    order.push('consent-info');
    return Promise.resolve({});
  });
  lib.AdsConsent.loadAndShowConsentFormIfRequired.mockImplementation(() => {
    order.push('consent-form');
    return Promise.resolve({});
  });
  lib.adsModule.setRequestConfiguration.mockImplementation(() => {
    order.push('config');
    return Promise.resolve();
  });
  lib.adsModule.initialize.mockImplementation(() => {
    order.push('initialize');
    return Promise.resolve([]);
  });

  await initializeAds();
  await initializeAds();

  expect(order).toEqual(['consent-info', 'consent-form', 'config', 'initialize']);
  expect(lib.adsModule.setRequestConfiguration).toHaveBeenCalledWith({
    maxAdContentRating: 'PG',
  });
  expect(lib.adsModule.initialize).toHaveBeenCalledTimes(1);
  expect(lib).toHaveBeenCalledTimes(1);
});

test('si el consentimiento falla no inicializa el SDK y permite reintentar', async () => {
  const {lib, initializeAds} = loadAds();
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  lib.AdsConsent.requestInfoUpdate
    .mockRejectedValueOnce(new Error('sin red'))
    .mockResolvedValue({});

  await expect(initializeAds()).resolves.toBeUndefined();
  expect(lib.adsModule.initialize).not.toHaveBeenCalled();
  expect(warn).toHaveBeenCalled();

  await initializeAds();
  expect(lib.adsModule.initialize).toHaveBeenCalledTimes(1);
  warn.mockRestore();
});
