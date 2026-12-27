// Mock manual de Jest para react-native-google-mobile-ads (se aplica solo a los
// módulos de node_modules). Evita cargar el módulo nativo en las pruebas.
const React = require('react');

const adsModule = {
  initialize: jest.fn(() => Promise.resolve([])),
  setRequestConfiguration: jest.fn(() => Promise.resolve()),
  openAdInspector: jest.fn(() => Promise.resolve()),
  setAppVolume: jest.fn(),
  setAppMuted: jest.fn(),
};

const mobileAds = jest.fn(() => adsModule);

const AdsConsent = {
  requestInfoUpdate: jest.fn(() => Promise.resolve({})),
  loadAndShowConsentFormIfRequired: jest.fn(() => Promise.resolve({})),
  getConsentInfo: jest.fn(() => Promise.resolve({privacyOptionsRequirementStatus: 'NOT_REQUIRED'})),
  showForm: jest.fn(() => Promise.resolve({})),
  showPrivacyOptionsForm: jest.fn(() => Promise.resolve({})),
  reset: jest.fn(),
};

const AdsConsentPrivacyOptionsRequirementStatus = {
  UNKNOWN: 'UNKNOWN',
  REQUIRED: 'REQUIRED',
  NOT_REQUIRED: 'NOT_REQUIRED',
};

function BannerAd(props) {
  return React.createElement('MockBannerAd', props);
}

const TestIds = {
  ADAPTIVE_BANNER: 'ca-app-pub-3940256099942544/9214589741',
  BANNER: 'ca-app-pub-3940256099942544/6300978111',
};

const BannerAdSize = {
  BANNER: 'BANNER',
  FULL_BANNER: 'FULL_BANNER',
  LARGE_BANNER: 'LARGE_BANNER',
  LEADERBOARD: 'LEADERBOARD',
  MEDIUM_RECTANGLE: 'MEDIUM_RECTANGLE',
  ADAPTIVE_BANNER: 'ADAPTIVE_BANNER',
  ANCHORED_ADAPTIVE_BANNER: 'ANCHORED_ADAPTIVE_BANNER',
  INLINE_ADAPTIVE_BANNER: 'INLINE_ADAPTIVE_BANNER',
  WIDE_SKYSCRAPER: 'WIDE_SKYSCRAPER',
};

const MaxAdContentRating = {G: 'G', PG: 'PG', T: 'T', MA: 'MA'};

module.exports = mobileAds;
module.exports.default = mobileAds;
module.exports.MobileAds = mobileAds;
module.exports.adsModule = adsModule;
module.exports.AdsConsent = AdsConsent;
module.exports.AdsConsentPrivacyOptionsRequirementStatus = AdsConsentPrivacyOptionsRequirementStatus;
module.exports.BannerAd = BannerAd;
module.exports.BannerAdSize = BannerAdSize;
module.exports.MaxAdContentRating = MaxAdContentRating;
module.exports.TestIds = TestIds;
