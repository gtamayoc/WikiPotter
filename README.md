# Wiki Potter

App tipo wiki de Harry Potter para Android (Google Play Store).

## Stack
- React Native (CLI, no Expo) + TypeScript
- React Navigation (stack)
- Zustand (estado global)
- Axios (HTTP)
- AsyncStorage (persistencia local)

## Requisitos previos
- Node.js LTS
- JDK 17
- Android Studio con SDK de Android y variable `ANDROID_HOME` configurada
- Dispositivo Android o emulador

## Instalación
```bash
cd "001 - app de harry potter"
npm install
```

## Ejecutar en Android
```bash
npm run android
```

## Estructura
```
src/
  components/   Componentes reutilizables
  screens/      Pantallas de la app
  navigation/   Navegación (stacks)
  services/     Servicios de API y HTTP
  store/        Estado global (Zustand)
  utils/        Utilidades
  assets/       Imágenes y fuentes
  constants/    Constantes
  types/        Tipos TypeScript
```