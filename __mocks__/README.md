# Jest Manual Mock — react-native-google-mobile-ads

## Overview
Manual Jest mock for the `react-native-google-mobile-ads` 14.2.0 package. Jest picks it up automatically for the real module under `node_modules` (the react-native preset enables manual mocks), so tests never load the native AdMob module. It replaces the SDK surface used by `src/services/ads.ts` and `src/components/AdBanner.tsx` with `jest.fn` stubs that resolve to fixed values.

## Interface
- CommonJS module exports (all on `module.exports`, `[react-native-google-mobile-ads.js:53-62]`):
  - `mobileAds` (also `default` and `MobileAds`): `jest.fn` that returns the shared `adsModule` object.
  - `adsModule`: `initialize()` (resolves `[]`), `setRequestConfiguration()` (resolves `undefined`), `openAdInspector()` (resolves `undefined`), `setAppVolume()`, `setAppMuted()` — all `jest.fn` `[react-native-google-mobile-ads.js:5-11]`.
  - `AdsConsent`: `requestInfoUpdate()` (resolves `{}`), `loadAndShowConsentFormIfRequired()` (resolves `{}`), `getConsentInfo()` (resolves `{privacyOptionsRequirementStatus: 'NOT_REQUIRED'}`), `showForm()` (resolves `{}`), `showPrivacyOptionsForm()` (resolves `{}`), `reset()` — all `jest.fn` `[react-native-google-mobile-ads.js:15-22]`.
  - `AdsConsentPrivacyOptionsRequirementStatus`: `{UNKNOWN, REQUIRED, NOT_REQUIRED}` string constants `[react-native-google-mobile-ads.js:24-28]`.
  - `BannerAd(props)`: React function component rendering the host type `MockBannerAd` with the given props `[react-native-google-mobile-ads.js:30-32]`.
  - `TestIds`: `{ADAPTIVE_BANNER: 'ca-app-pub-3940256099942544/9214589741', BANNER: 'ca-app-pub-3940256099942544/6300978111'}` (Google test IDs) `[react-native-google-mobile-ads.js:34-37]`.
  - `BannerAdSize`: string enum `BANNER`, `FULL_BANNER`, `LARGE_BANNER`, `LEADERBOARD`, `MEDIUM_RECTANGLE`, `ADAPTIVE_BANNER`, `ANCHORED_ADAPTIVE_BANNER`, `INLINE_ADAPTIVE_BANNER`, `WIDE_SKYSCRAPER` `[react-native-google-mobile-ads.js:39-49]`.
  - `MaxAdContentRating`: `{G, PG, T, MA}` `[react-native-google-mobile-ads.js:51]`.

## Invariants
- Only `react` is required; the mock never requires the real `react-native-google-mobile-ads` module or any native module `[react-native-google-mobile-ads.js:3]`.
- `module.exports` is callable as `mobileAds` and also carries every named export; `default` and `MobileAds` reference the same `jest.fn` instance `[react-native-google-mobile-ads.js:53-55]`.
- Default consent state is `privacyOptionsRequirementStatus: 'NOT_REQUIRED'`, so the privacy-options link in `AdBanner` is hidden unless a test overrides `AdsConsent.getConsentInfo` `[react-native-google-mobile-ads.js:18]`.
- `BannerAd` never renders a native view; tests assert on the `MockBannerAd` element and its props `[react-native-google-mobile-ads.js:30-32]`.
- `mobileAds()` returns the same `adsModule` object on every call, so call assertions on `initialize`, `setRequestConfiguration`, etc. are shared across calls `[react-native-google-mobile-ads.js:5-13]`.
- The `TestIds` values are Google's published test IDs and must stay test IDs; production IDs live in `src/config/ads.ts` and `app.json`.

## Side Effects
- None at runtime beyond constructing `jest.fn` stubs at module load: no network, disk, or native calls.
- Mock call history persists within a test file unless tests clear it or use fresh module registries.

## Verification
- Run: `npm test -- --runInBand`
