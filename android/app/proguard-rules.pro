# Reglas ProGuard/R8 de WikiPotter.
# React Native (react-android) aporta sus propias reglas de consumidor: @DoNotStrip,
# NativeModule, JavaScriptModule, bridge, turbomodule, JNI, yoga, etc.

# Hermes: clases Java con enlaces JNI al motor.
-keep class com.facebook.hermes.** { *; }

# Módulos nativos de las librerías enlazadas (no publican consumer rules).
-keep class com.reactnativecommunity.asyncstorage.** { *; }
-keep class com.reactnativecommunity.netinfo.** { *; }
-keep class com.swmansion.rnscreens.** { *; }
-keep class com.swmansion.gesturehandler.** { *; }
-keep class com.th3rdwave.safeareacontext.** { *; }

# Clases de la app referenciadas desde el manifiesto o por reflexión.
-keep class com.giutaca123.wikipotter.** { *; }

# AdMob (react-native-google-mobile-ads): módulo nativo, ViewManager del banner y
# SDK de consentimiento UMP (regla indicada en su documentación).
-keep class io.invertase.googlemobileads.** { *; }
-keep class com.google.android.gms.internal.consent_sdk.** { *; }
