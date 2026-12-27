# Componentes

## Overview
Componentes reutilizables de UI: la tarjeta de personaje y el banner de AdMob no invasivo que se muestra al pie de la pantalla de inicio.

## Interface
- `CharacterCard` (`[CharacterCard.tsx:CharacterCard]`): props `{character: Character; onPress: (id: string) => void}`. Tarjeta pulsable con foto remota (o inicial si no hay imagen o falla la carga), nombre, rol y casa.
- `AdBanner` (`[AdBanner.tsx:AdBanner]`): sin props. Renderiza `BannerAd` con `unitId={getBannerAdUnitId()}` y `size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}` y, si la normativa lo exige, el botón «Opciones de privacidad de anuncios».

## Invariants
- `CharacterCard` muestra la inicial con `importantForAccessibility="no-hide-descendants"` cuando no hay `character.image` o falla `onError`; la etiqueta accesible es `name, role, house` unidos con `, ` y omite los vacíos.
- `AdBanner` devuelve `null` hasta que `initializeAds()` se resuelve.
- `AdBanner` se oculta sin dejar hueco si falla la carga (`onAdFailedToLoad`), salvo que el enlace de privacidad sea obligatorio.
- El enlace de privacidad solo aparece si `AdsConsent.getConsentInfo()` informa `privacyOptionsRequirementStatus === AdsConsentPrivacyOptionsRequirementStatus.REQUIRED`; su pulsación llama a `AdsConsent.showPrivacyOptionsForm()`.
- `AdBanner` no envuelve el anuncio en un contenedor con `accessibilityLabel` propio (no duplica la accesibilidad del anuncio ni el icono AdChoices).
- Los componentes no navegan por sí mismos: `onPress` se delega al padre.

## Side Effects
- `AdBanner` al montarse inicializa AdMob/UMP vía `initializeAds()`, consulta `AdsConsent.getConsentInfo()` y solicita la carga del banner al SDK de AdMob; puede abrir el formulario de privacidad UMP.
- `CharacterCard` carga la imagen remota con `Image` de React Native.
- Estilos locales (`StyleSheet.create`); sin estado global ni almacenamiento.

## Verification
- Run: `npm test -- --runInBand`
