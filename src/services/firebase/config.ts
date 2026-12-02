/**
 * Configuración preparada para conectar Firebase más adelante.
 * Cuando estés listo para conectar tu proyecto Firebase:
 * 1. Instala `firebase` (`npm install firebase`)
 * 2. Rellena `firebaseConfig` con tus credenciales de Firebase Console
 * 3. Cambia `USE_MOCK_DATA` a `false`
 */
export const USE_MOCK_DATA = true;

export const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
};
